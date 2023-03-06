const Joi = require('joi');

const questionSchema = Joi.object({
  question: Joi.string().required(),
  options: Joi.array().items(Joi.string().required()).min(4).max(4).required(),
  correct_index: Joi.number().integer().min(0).max(3).required(),
  subject: Joi.string().required()
})
const multipleQuestions = Joi.array().items(questionSchema).min(1).required()

const schemas = {
  questionSchema,multipleQuestions
}

module.exports = schemas;