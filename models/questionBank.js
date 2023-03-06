const db = require('./database')

const getQuestion = async (subject, difficulty) => {
  let res = await db.query('Select * from question_bank where subject = $1', [subject])
  if (res && res.rowCount) {
    return res.rows[Math.floor(Math.random() * res.rowCount)]
  }
  return null
}

const getQuestionById = async (id) => {
  let res = await db.query('Select * from question_bank where id = $1', [id])
  if (res && res.rowCount) {
    return res.rows[0]
  }
  return null
}
const getSubjectList = async () => {
  return await (await db.query('Select * from subject_list')).rows
}

const addQuestion = async ({question, subject, options, correct_option}) => {
  let res = await db.query("Insert into question_bank (body, subject, options, correct_option) values ($1, $2, $3, $4)", [
    question, subject, options, correct_option
  ])
  if (res && res.rowCount) {
    return true
  }
  return false
}

const updateQuestion = async (qId, {question, subject, options, correct_option}) => {
  let sets = []
  if (question) {
    sets.push(`question = '${question}'`)
  }
  if (subject) {
    sets.push(`subject = '${subject}'`)
  }
  if (options) {
    sets.push(`options = '${options}'`)
  }
  if (correct_option) {
    sets.push(`correct_option = '${correct_option}'`)
  }
  let res = await db.query(`update question_bank set ${sets.join(', ')} where id = $1`, [
    qId
  ])
  if (res && res.rowCount) {
    return true
  }
  return false
}

module.exports = {
  getQuestion,
  getSubjectList,
  addQuestion,
  updateQuestion,
  getQuestionById
}