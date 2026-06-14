const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const createRequestSchema = Joi.object({
  title: Joi.string().max(100).required(),
  description: Joi.string().required(),
  bountyAmount: Joi.number().min(1).required(),
});

const createAnswerSchema = Joi.object({
  content: Joi.string().required(),
});

module.exports = {
  registerSchema,
  loginSchema,
  createRequestSchema,
  createAnswerSchema
};
