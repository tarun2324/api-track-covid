// const mysql = require('mysql2')
const { Client, Pool } = require("pg")
// docker run -dp 3309:3306 -v /Users/tarunjain/bike_data_dump:/var/lib/mysql -e MYSQL_ROOT_PASSWORD=tarun@123 -e MYSQL_DATABASE=bike_rental -e MYSQL_ROOT_HOST=%  mysql/mysql-server

// const database = mysql.createConnection({
//   user: process.env.MYSQL_DB_USER,
//   password: process.env.MYSQL_DB_PASSWORD,
//   database: process.env.MYSQL_DB_DATABASE,
//   host: process.env.MYSQL_DB_HOST,
//   port: process.env.MYSQL_DB_PORT,
// });

// module.exports = database

// var client = null
const pool = new Pool({
  user: process.env.MYSQL_DB_USER,
  host: process.env.MYSQL_DB_HOST,
  database: process.env.MYSQL_DB_DATABASE,
  password: process.env.MYSQL_DB_PASSWORD,
  port: process.env.MYSQL_DB_PORT,
  ssl: false
})

const getClient = () => {
  if (!client) {
    client = new Client({
			user: process.env.MYSQL_DB_USER,
			host: process.env.MYSQL_DB_HOST,
			database: process.env.MYSQL_DB_DATABASE,
			password: process.env.MYSQL_DB_PASSWORD,
			port: process.env.MYSQL_DB_PORT,
      ssl: false
		})
  }
  return client
}

module.exports = {
  query: async (text, params) => {
    // invocation timestamp for the query method
    const start = Date.now();
    try {
        const res = await pool.query(text, params);
        // time elapsed since invocation to execution
        const duration = Date.now() - start;
        console.log(
          'executed query', 
          {text, duration, rows: res.rowCount}
        );
        return res;
    } catch (error) {
        console.log('error in query', {text});
        throw error;
    }
}
}

// connectDb()
