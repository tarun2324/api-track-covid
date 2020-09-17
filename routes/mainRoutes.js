const Router = require("koa-router")
const get_data_controller = require('../controllers/getData')
const state_data_controller = require('../controllers/stateData')
const fs = require('fs')
const path = require('path')
const _ = require('underscore')

const router = new Router()

router.get('/', async (ctx, next) => {
	ctx.body = "Hello World";
})

router.get('/get-data-direct', get_data_controller.get_data_direct)

router.get('/fetch-questions', async (ctx, next) => {
	let data =  JSON.parse(fs.readFileSync(path.resolve(__dirname, '../storage/app/questions.json')))
	data = _.mapObject(data, (value, id) => {
		return {...value, question_id: id, hard_skills: Object.keys(value.hard_skills), soft_skills: Object.keys(value.soft_skills)}
	})
	ctx.body = data
})

router.post('/update-questions', async (ctx, next) => {
	let question_id = ctx.request.body.question_id
	let data =  JSON.parse(fs.readFileSync(path.resolve(__dirname, '../storage/app/questions.json')))
	let temp = {}
	_.mapObject(data, (value, id) => {
		if (id !== question_id) {
				temp[id] = {...value, hard_skills: Object.keys(value.hard_skills), soft_skills: Object.keys(value.soft_skills)}
		}
	})
	ctx.body = temp
})



router.post('/:id', async (ctx, next) => {
	console.log(ctx.request.body);
	console.log(ctx.query.foo);
	ctx.body = 'Post Hello World!';
})

router.get('/state-wise-data', state_data_controller.get_state_data)

router.get('/endpoint/:id', async (ctx, next) => {
 console.log(ctx.params);
 console.log(ctx.query.foo);
 ctx.body = 'Get Hello World!';
})

module.exports  = router