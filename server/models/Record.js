const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  data: {
    type: Object, // Can store any JSON data/fields
    required: true
  },
  dataHash: {
    type: String,
    required: true,
    unique: true // Enforce global uniqueness at the DB level
  }
}, { timestamps: true });

// Note: A unique index on dataHash is useful, but since we might want users to have their own scoped uniqueness, 
// we can make a compound index if needed. For now, let's assume global redundancy removal system.
recordSchema.index({ dataHash: 1 }, { unique: true });

const Record = mongoose.model('Record', recordSchema);

module.exports = Record;
