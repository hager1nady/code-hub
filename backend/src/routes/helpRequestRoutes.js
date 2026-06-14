const express = require('express');
const { createRequest, getRequests, getRequest, selectWinner } = require('../controllers/helpRequestController');
const { createAnswer, getAnswersForRequest } = require('../controllers/answerController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createRequestSchema, createAnswerSchema } = require('../validations');

const router = express.Router();

router.route('/')
  .get(getRequests)
  .post(protect, validate(createRequestSchema), createRequest);

router.route('/:id')
  .get(getRequest);

router.route('/:id/answers')
  .get(getAnswersForRequest)
  .post(protect, validate(createAnswerSchema), createAnswer);

router.route('/:id/select-winner')
  .post(protect, selectWinner);

module.exports = router;
