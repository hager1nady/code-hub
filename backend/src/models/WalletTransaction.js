const mongoose = require('mongoose');

const WalletTransactionSchema = new mongoose.Schema({
  fromUser: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  toUser: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  amount: {
    type: Number,
    required: true
  },
  requestId: {
    type: mongoose.Schema.ObjectId,
    ref: 'HelpRequest'
  },
  type: {
    type: String,
    enum: ['bounty_transfer', 'deposit', 'withdrawal'],
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('WalletTransaction', WalletTransactionSchema);
