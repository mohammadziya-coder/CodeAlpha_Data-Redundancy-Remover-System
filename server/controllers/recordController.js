const Record = require('../models/Record');
const AuditLog = require('../models/AuditLog');
const { generateDataHash } = require('../utils/hashHelper');
const csvParser = require('csv-parser');
const { Readable } = require('stream');

// @desc    Upload and process records (CSV/JSON)
// @route   POST /api/records/upload
// @access  Private
const uploadRecords = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const userId = req.user._id;
    let recordsToProcess = [];

    // Parse the file based on mimetype
    if (req.file.mimetype === 'application/json' || req.file.originalname.endsWith('.json')) {
      const parsedData = JSON.parse(req.file.buffer.toString());
      recordsToProcess = Array.isArray(parsedData) ? parsedData : [parsedData];
    } else {
      // CSV parsing
      const results = [];
      const bufferStream = Readable.from(req.file.buffer.toString());
      await new Promise((resolve, reject) => {
        bufferStream
          .pipe(csvParser())
          .on('data', (data) => results.push(data))
          .on('end', () => {
            recordsToProcess = results;
            resolve();
          })
          .on('error', (err) => reject(err));
      });
    }

    if (recordsToProcess.length === 0) {
      return res.status(400).json({ message: 'File is empty or could not be parsed' });
    }

    let duplicateCount = 0;
    let storedCount = 0;
    const newRecords = [];
    const auditLogs = [];

    // Hash all records and check against existing hashes in DB
    const processedHashes = new Set();
    const recordsWithHashes = recordsToProcess.map(record => ({
      data: record,
      dataHash: generateDataHash(record),
      userId
    }));

    const allHashes = recordsWithHashes.map(r => r.dataHash);
    const existingRecords = await Record.find({ dataHash: { $in: allHashes } }).select('dataHash');
    const existingHashesSet = new Set(existingRecords.map(r => r.dataHash));

    for (const item of recordsWithHashes) {
      if (existingHashesSet.has(item.dataHash) || processedHashes.has(item.dataHash)) {
        duplicateCount++;
        auditLogs.push({
          userId,
          eventType: 'DUPLICATE_REJECTED',
          details: { rejectedData: item.data }
        });
      } else {
        storedCount++;
        newRecords.push(item);
        processedHashes.add(item.dataHash); // Prevent duplicates within the same batch
        auditLogs.push({
          userId,
          eventType: 'UNIQUE_STORED',
          details: { storedData: item.data }
        });
      }
    }

    if (newRecords.length > 0) {
      await Record.insertMany(newRecords);
    }
    if (auditLogs.length > 0) {
      await AuditLog.insertMany(auditLogs);
    }

    res.status(200).json({
      message: 'Processing complete',
      totalProcessed: recordsToProcess.length,
      storedCount,
      duplicateCount
    });

  } catch (error) {
    console.error('Upload Error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard stats
// @route   GET /api/records/stats
// @access  Private
const getDashboardStats = async (req, res) => {
  try {
    const totalRecords = await Record.countDocuments();
    const duplicatesRejected = await AuditLog.countDocuments({ eventType: 'DUPLICATE_REJECTED' });
    const uniqueRecordsStored = await AuditLog.countDocuments({ eventType: 'UNIQUE_STORED' });

    res.status(200).json({
      totalRecords,
      duplicatesRejected,
      uniqueRecordsStored
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search/List records with pagination
// @route   GET /api/records
// @access  Private
const getRecords = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = {}; // Add search functionality here if needed
    if (req.query.search) {
       // A very basic text search on the stringified data for demonstration
       // Real-world would likely use specific indexed fields or MongoDB text search
       query.$expr = {
         $regexMatch: {
           input: { $toString: "$data" },
           regex: req.query.search,
           options: "i"
         }
       }
    }

    const records = await Record.find(query).skip(skip).limit(limit).sort({ createdAt: -1 });
    const count = await Record.countDocuments(query);

    res.status(200).json({
      records,
      page,
      pages: Math.ceil(count / limit),
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a record
// @route   DELETE /api/records/:id
// @access  Private
const deleteRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    await record.deleteOne();

    await AuditLog.create({
      userId: req.user._id,
      eventType: 'RECORD_DELETED',
      details: { deletedData: record.data }
    });

    res.status(200).json({ message: 'Record removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Audit Logs
// @route   GET /api/records/audit-logs
// @access  Private
const getAuditLogs = async (req, res) => {
  try {
    const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(100).populate('userId', 'name email');
    res.status(200).json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Export Records as CSV
// @route   GET /api/records/export
// @access  Private
const exportRecords = async (req, res) => {
  try {
    const records = await Record.find().select('data -_id');
    
    if (records.length === 0) {
      return res.status(400).json({ message: 'No records to export' });
    }

    const dataArray = records.map(r => r.data);
    const headers = Array.from(new Set(dataArray.flatMap(Object.keys)));
    
    const csvRows = [];
    csvRows.push(headers.join(',')); // Add headers
    
    for (const row of dataArray) {
      const values = headers.map(header => {
        const escaped = ('' + (row[header] || '')).replace(/"/g, '\\"');
        return `"${escaped}"`;
      });
      csvRows.push(values.join(','));
    }

    await AuditLog.create({
      userId: req.user._id,
      eventType: 'EXPORTED_CSV',
      details: { recordCount: records.length }
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=records_export.csv');
    res.status(200).send(csvRows.join('\n'));
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  uploadRecords,
  getDashboardStats,
  getRecords,
  deleteRecord,
  getAuditLogs,
  exportRecords
};
