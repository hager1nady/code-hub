const mongoose = require('mongoose');

const AnswerSchema = new mongoose.Schema({
  requestId: {
    type: mongoose.Schema.ObjectId,
    ref: 'HelpRequest',
    required: true
  },
  helperId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: [true, 'Please provide answer content']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Answer', AnswerSchema);
