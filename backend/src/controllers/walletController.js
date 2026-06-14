const User = require('../models/User');
const WalletTransaction = require('../models/WalletTransaction');

exports.getWalletBalance = async (req, res) => {
  const user = await User.findById(req.user.id);
  res.status(200).json({ success: true, balance: user.walletBalance });
};

exports.getTransactions = async (req, res) => {
  const transactions = await WalletTransaction.find({
    $or: [{ fromUser: req.user.id }, { toUser: req.user.id }]
  })
  .populate('fromUser', 'name email')
  .populate('toUser', 'name email')
  .populate('requestId', 'title')
  .sort('-createdAt');

  res.status(200).json({ success: true, data: transactions });
};
