const Answer = require('../models/Answer');
const HelpRequest = require('../models/HelpRequest');

exports.createAnswer = async (req, res) => {
  const { id: requestId } = req.params;
  const { content } = req.body;

  const request = await HelpRequest.findById(requestId);
  if (!request) {
    return res.status(404).json({ success: false, message: 'Help request not found' });
  }

  if (request.status === 'solved') {
    return res.status(400).json({ success: false, message: 'Cannot answer a solved request' });
  }

  if (request.createdBy.toString() === req.user.id.toString()) {
    return res.status(400).json({ success: false, message: 'Cannot answer your own request' });
  }

  const answer = await Answer.create({
    requestId,
    helperId: req.user.id,
    content
  });

  res.status(201).json({ success: true, data: answer });
};

exports.getAnswersForRequest = async (req, res) => {
  const { id: requestId } = req.params;
  const answers = await Answer.find({ requestId }).populate('helperId', 'name email');
  res.status(200).json({ success: true, data: answers });
};
