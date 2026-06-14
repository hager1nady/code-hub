const HelpRequest = require('../models/HelpRequest');
const transactionService = require('../services/transactionService');
const User = require('../models/User');

exports.createRequest = async (req, res) => {
  const { title, description, bountyAmount } = req.body;

  // Check user balance
  const user = await User.findById(req.user.id);
  if (user.walletBalance < bountyAmount) {
    return res.status(400).json({ success: false, message: 'Insufficient wallet balance' });
  }

  const request = await HelpRequest.create({
    title,
    description,
    bountyAmount,
    createdBy: req.user.id
  });

  res.status(201).json({ success: true, data: request });
};

exports.getRequests = async (req, res) => {
  const requests = await HelpRequest.find().populate('createdBy', 'name email').sort('-createdAt');
  res.status(200).json({ success: true, data: requests });
};

exports.getRequest = async (req, res) => {
  const request = await HelpRequest.findById(req.params.id)
    .populate('createdBy', 'name email')
    .populate('selectedAnswer');

  if (!request) {
    return res.status(404).json({ success: false, message: 'Help request not found' });
  }

  res.status(200).json({ success: true, data: request });
};

exports.selectWinner = async (req, res) => {
  const { id: requestId } = req.params;
  const { answerId } = req.body;

  try {
    const updatedRequest = await transactionService.selectWinnerAndTransferBounty(requestId, answerId, req.user.id);
    res.status(200).json({ success: true, data: updatedRequest });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
