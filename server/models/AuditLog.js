const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  eventType: {
    type: String,
    required: true, // e.g., 'DUPLICATE_REJECTED', 'UNIQUE_STORED'
    enum: ['DUPLICATE_REJECTED', 'UNIQUE_STORED', 'RECORD_DELETED', 'EXPORTED_CSV']
  },
  details: {
    type: Object,
    required: true
  }
}, { timestamps: true });

const AuditLog = mongoose.model('AuditLog', auditLogSchema);

module.exports = AuditLog;
