const Router = require("koa-router")
const get_data_controller = require('../controllers/getData')

const router = new Router()

router.get('/', async (ctx, next) => {
	ctx.body = "Hello World";
})

router.get('/get-data-direct', get_data_controller.get_data_direct)

module.exports  = router