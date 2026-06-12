const express = require('express');
const router = express.Router();
const { 
  uploadRecords, 
  getDashboardStats, 
  getRecords, 
  deleteRecord, 
  getAuditLogs, 
  exportRecords 
} = require('../controllers/recordController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.post('/upload', protect, upload.single('file'), uploadRecords);
router.get('/stats', protect, getDashboardStats);
router.get('/', protect, getRecords);
router.delete('/:id', protect, deleteRecord);
router.get('/audit-logs', protect, getAuditLogs);
router.get('/export', protect, exportRecords);

module.exports = router;
