const { addQuestion, updateQuestion, getQuestion, getQuestionById } = require("../models/questionBank")
const { createId } = require("../utils/helper")
const {multipleQuestions, questionSchema} = require('./schema')

const create = async(ctx) => {
  const {error, value} = questionSchema.validate(ctx.request.body)
  if (error) {
    return ctx.body = {
      error: true,
      message: error.details
    }
  }
  const {question, subject, options, correct_index} = value
  let modifiedOptions = options.map(el => ({
    id: createId(el),
    title: el
  }))
  let success = await addQuestion({question, subject, options: JSON.stringify(modifiedOptions), correct_option: modifiedOptions[correct_index].id})
  return ctx.body = {
    success
  }
}

const create_bulk = async ctx => {
  const questions = ctx.request.body
  const {error, value} = multipleQuestions.validate(questions)
  if (error) {
    return ctx.body = {
      error: true,
      message: error.details
    }
  }

  let arr = value.map(el => {
    const {question, subject, options, correct_index} = el
    let modifiedOptions = options.map(elm => ({
      id: createId(elm),
      title: elm
    }))
    return  addQuestion({question, subject, options: JSON.stringify(modifiedOptions), correct_option: modifiedOptions[correct_index].id})
  })
  let result = await Promise.all(arr)
  return ctx.body = {
    result
  }
}

const updateOptions = async ctx => {
  const qId = ctx.params.id
  let question = await getQuestionById(qId)

  let optString = question['options']
  console.log(optString);
  
  optString = optString.replace(/\{\"\{/ig, "[{")
  optString = optString.replace(/\}\"\}/ig, "}]")
  optString = optString.replace(/\\\\\\/ig, '')
  optString = optString.replace(/","/ig, ",")
  optString = optString.replace(/\\"/ig, '"')
  optString = optString.replace(/\\"/ig, '"')
  // console.log(typeof optString);
  // return ctx.body = {
  //   org: question['options'],
  //   optString: optString,
  // }
  // console.log(optString);


  let success = await updateQuestion(qId, {options: optString})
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
  create, update,updateOptions,create_bulk
}