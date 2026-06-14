const mongoose = require('mongoose');
const User = require('../models/User');
const HelpRequest = require('../models/HelpRequest');
const Answer = require('../models/Answer');
const WalletTransaction = require('../models/WalletTransaction');

exports.selectWinnerAndTransferBounty = async (requestId, answerId, requestOwnerId) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const helpRequest = await HelpRequest.findById(requestId).session(session);
    if (!helpRequest) {
      throw new Error('Help request not found');
    }

    if (helpRequest.createdBy.toString() !== requestOwnerId.toString()) {
      throw new Error('Not authorized to select winner for this request');
    }

    if (helpRequest.status === 'solved') {
      throw new Error('Request is already solved');
    }

    const answer = await Answer.findById(answerId).session(session);
    if (!answer) {
      throw new Error('Answer not found');
    }

    if (answer.requestId.toString() !== requestId.toString()) {
      throw new Error('Answer does not belong to this request');
    }

    if (answer.helperId.toString() === requestOwnerId.toString()) {
      throw new Error('Cannot select your own answer');
    }

    const requester = await User.findById(requestOwnerId).session(session);
    const helper = await User.findById(answer.helperId).session(session);

    if (requester.walletBalance < helpRequest.bountyAmount) {
      throw new Error('Insufficient wallet balance to pay the bounty');
    }

    // Deduct from requester
    requester.walletBalance -= helpRequest.bountyAmount;
    await requester.save({ session });

    // Add to helper
    helper.walletBalance += helpRequest.bountyAmount;
    await helper.save({ session });

    // Create Transactions
    await WalletTransaction.create([{
      fromUser: requester._id,
      toUser: helper._id,
      amount: helpRequest.bountyAmount,
      requestId: helpRequest._id,
      type: 'bounty_transfer'
    }], { session });

    // Update Request
    helpRequest.status = 'solved';
    helpRequest.selectedAnswer = answer._id;
    await helpRequest.save({ session });

    await session.commitTransaction();
    session.endSession();

    return helpRequest;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
