const { addQuestion, updateQuestion } = require("../models/questionBank")
const { createId } = require("../utils/helper")

const create = async(ctx) => {
  const {question, subject, options, correct_index} = ctx.request.body
  if (!question || !subject) {
    return ctx.body = {
      error: true,
      message: "Subject and question required"
    }
  }
  if (!options || options.length !== 4) {
    return ctx.body = {
      error: true,
      message: "Option should be array of length 4"
    }
  }
  let modifiedOptions = options.map(el => ({
    id: createId(el),
    title: el
  }))
  let success = await addQuestion({question, subject, options: (modifiedOptions), correct_option: modifiedOptions[correct_index].id})
  return ctx.body = {
    success
  }
}

const update = async(ctx) => {
  const qId = ctx.params.id
  const {question, subject, options, correct_index} = ctx.request.body
  let modifiedOptions
  if (options) {
    modifiedOptions = options.map(el => ({
      id: createId(el),
      title: el
    }))
  }
  let success = await updateQuestion(qId, {question, subject, options: JSON.stringify(modifiedOptions), correct_option: correct_index !== undefined ? modifiedOptions[correct_index].id : undefined})
  return ctx.body = {
    success
  }
}

module.exports = {
  create, update
}