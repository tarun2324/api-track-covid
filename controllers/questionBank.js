const { addQuestion, updateQuestion, getQuestion, getQuestionById } = require("../models/questionBank")
const { createId } = require("../utils/helper")

const create = async(ctx) => {
  const {question, subject, options, correct_index, questions} = ctx.request.body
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
  let success = await addQuestion({question, subject, options: JSON.stringify(modifiedOptions), correct_option: modifiedOptions[correct_index].id})
  return ctx.body = {
    success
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
  create, update,updateOptions
}