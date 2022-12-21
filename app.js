const Koa = require('koa');
const cors = require('@koa/cors');
const Router = require('koa-router');
const logger = require('koa-logger');
const bodyParser = require('koa-body');
require('isomorphic-fetch')
const fs = require('fs')
const path = require('path')
require('dotenv').config();

const router = new Router()
const app = new Koa();
const initDatabse = require('./models/init')

// reset timestamp on each update
// fs.writeFileSync(path.resolve(__dirname, './storage/app/timestamp.json'), JSON.stringify({api: 0, scrapper: 0}))

app.use(cors({
	credentials: true
}));
app.use(logger());
app.use(bodyParser({
   formidable:{uploadDir: './uploads'},
   multipart: true,
   urlencoded: true
}))

const mainRoute = require('./routes')

app.use(mainRoute.routes());
app.use(router.allowedMethods());
// INIT Database
initDatabse()
console.log("App is running at port :", (process.env.PORT || 5000));
app.listen(process.env.PORT || 5000);