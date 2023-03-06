const Router = require("koa-router")
const controller = require('../controllers/questionBank')

const router = new Router()
router.get('/:id', async (ctx, next) => {
	console.log(ctx.request, ctx.params);
	ctx.body = "Implement Function";
})
router.post('/', controller.create)
router.post('/bulk', controller.create_bulk)
router.put('/updateOption/:id', controller.updateOptions)
router.put('/:id', controller.update)

module.exports  = router