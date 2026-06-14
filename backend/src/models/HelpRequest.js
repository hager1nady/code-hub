const mongoose = require('mongoose');

const HelpRequestSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title can not be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  bountyAmount: {
    type: Number,
    required: [true, 'Please add a bounty amount'],
    min: [1, 'Bounty amount must be greater than zero']
  },
  createdBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  selectedAnswer: {
    type: mongoose.Schema.ObjectId,
    ref: 'Answer'
  },
  status: {
    type: String,
    enum: ['open', 'solved'],
    default: 'open'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('HelpRequest', HelpRequestSchema);
