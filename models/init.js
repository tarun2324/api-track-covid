const db = require("./database")
// trip_id	user_id	bike_id	start_at	end_at	rating	is_cancelled

async function init() {
	const questionTable = `CREATE TABLE IF NOT EXISTS question_bank(id SERIAL PRIMARY KEY, body TEXT, subject varchar(20), tags varchar(100), options TEXT, correct_option varchar(32));`
	const userLogTable = `CREATE TABLE IF NOT EXISTS user_question_logs(id SERIAL PRIMARY KEY, user_id varchar(15), question_id int, wamid varchar(80), response_id varchar(32) default null, sent_at timestamp, response_at timestamp);`
	const subjectTable = `CREATE TABLE IF NOT EXISTS subject_list(id SERIAL PRIMARY KEY, subject varchar(30));`
	const userSubjectTable = `CREATE TABLE IF NOT EXISTS user_subject_selection(id SERIAL PRIMARY KEY, user_id varchar(15) , subject_id int, created_at timestamp);`

	// const sqlQueryUsers = `CREATE TABLE IF NOT EXISTS users(uid varchar(55) not null, name VARCHAR(55), role ENUM('manager', 'admin', 'user'), email varchar(255), is_blocked ENUM('true', 'false'), PRIMARY KEY(uid));`
	// const sqlQueryUsers = `CREATE TABLE IF NOT EXISTS users(uid varchar(55) not null, name VARCHAR(55), role ENUM('manager', 'admin', 'user'), email varchar(255), is_blocked ENUM('true', 'false'), PRIMARY KEY(uid));`;
	// const sqlQueryBikeDetails = `CREATE TABLE IF NOT EXISTS bike_details(id int AUTO_INCREMENT, manager_id VARCHAR(50), model VARCHAR(255), color VARCHAR(50), location VARCHAR(50), image_url varchar(255), is_deleted ENUM('true', 'false'), PRIMARY KEY (id), INDEX manager (manager_id), INDEX my_index (model, color, location));`;
	// const sqlQueryBikeLogs = `CREATE TABLE IF NOT EXISTS bike_logs(id int AUTO_INCREMENT, user_id VARCHAR(50), bike_id int, start_at int(11),  end_at int(11), rating ENUM('1','2','3','4','5') default null, is_cancelled ENUM('true', 'false') default null, PRIMARY KEY(id), INDEX manager (user_id), INDEX bike (bike_id));`;

	// database.query(sqlQueryBikeDetails, (err) => {
	//   if (err) throw err;
	// });
	// await db.query(userLogTable)
	// await db.query(questionTable)
	// await db.query(subjectTable)
	// await db.query(userSubjectTable)
	// db.query("Insert into subject_list (subject) values ('maths'), ('physics'), ('chemistry'), ('general knowledge'), ('english')")
	// await pool.query(`Insert into question_bank (body, subject, options, correct_option) values ('${body}','maths', '${options}', ${correct_option})`)
	// let res = await db.query("select * from question_bank")
	// let res = await db.query("select * from user_question_logs")
	// console.log(res.rows);
	// let res = await db.query("update question_bank set options = $1 where id = 12",[
	// 	JSON.stringify([
	// 		{"id":"117","title":"117"},
	// 		{"id":"3120","title":"3120"},
	// 		{"id":"3380","title":"3380"},
	// 		{"id":"3520","title":"3520"}
	// 	])
	// ])

	// database.query(questionTable, (err) => {
	// 	if (err) {
  //     console.log(err);
  //     throw err
  //   } 
	// })
	// database.query(
	// 	"Insert into question_bank (body, options, correct_option) values (?, ?, ?)",
	// 	[body, options, correct_option],
	// 	(err, results) => {
	// 		return err ? console.log(err) : console.log("success", results)
	// 	}
	// )
	// database.query(sqlQueryUsers, (err) => {
	// 	if (err) throw err
	// })
}

module.exports = init

// SELECT * from bike_log C join (SELECT A.user_id as user_id, min(A.start_at), max(A.end_at), count(A.bike_id), avg(A.rating)
// FROM bike_log A inner join bike B on B.id = A.bike_id group by A.user_id) as D on C.user_id = D.user_id;
