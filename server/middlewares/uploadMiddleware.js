const multer = require('multer');

// Configure multer to store files in memory
const storage = multer.memoryStorage();

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    // Accept only CSV or JSON files
    if (
      file.mimetype === 'text/csv' || 
      file.mimetype === 'application/json' ||
      file.originalname.endsWith('.csv') ||
      file.originalname.endsWith('.json')
    ) {
      cb(null, true);
    } else {
      cb(new Error('Only CSV and JSON files are allowed!'), false);
    }
  }
});

module.exports = upload;
