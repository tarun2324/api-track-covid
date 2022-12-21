const db = require('./database')

const logSentQuestion = async (to, questionId, wamid) => {
  return await db.query("Insert into user_question_logs ( user_id, question_id, wamid, sent_at) values ($1, $2, $3, now())", [
    to, questionId, wamid
  ])
}
const updateQuestionResponse = async (responseId, wamid) => {
  return await db.query("update user_question_logs set response_id = $1, response_at = now() where wamid = $2", [
    responseId, wamid
  ])
}
const getQuestionFromWamid = async (wamid) => {
  let list = await db.query("Select B.* from user_question_logs A left join question_bank B on A.question_id = B.id where A.wamid = $1", [
    wamid
  ])
  if (list.rowCount) {
    return list.rows[0]
  }
  return null
}
const getUserSelectedSubject = async (userId) => {
  let selectedSubject = db.query("Select B.subject from user_subject_selection as A left join subject_list as B on A.subject_id = B.id where A.user_id = $1 order by A.created_at desc", [userId])
  if (selectedSubject.rowCount) {
    return selectedSubject.rows[0].subject
  }
  return null
}

module.exports = {
  logSentQuestion,
  updateQuestionResponse,
  getQuestionFromWamid,
  getUserSelectedSubject
}