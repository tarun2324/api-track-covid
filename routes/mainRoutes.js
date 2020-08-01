const Router = require("koa-router")
const get_data_controller = require('../controllers/getData')

const router = new Router()

router.get('/', async (ctx, next) => {
	ctx.body = "Hello World";
})

router.get('/get-data', get_data_controller.get_data)
router.get('/get-data-direct', get_data_controller.get_data_direct)

router.post('/:id', async (ctx, next) => {
	console.log(ctx.request.body);
	console.log(ctx.query.foo);
	ctx.body = 'Post Hello World!';
})

router.get('/endpoint/:id', async (ctx, next) => {
 console.log(ctx.params);
 console.log(ctx.query.foo);
 ctx.body = 'Get Hello World!';
})

module.exports  = router