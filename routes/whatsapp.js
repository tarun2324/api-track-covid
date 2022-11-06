const Router = require("koa-router")
const controller = require('../controllers/whatsappController')

const router = new Router()
router.get('/', async (ctx, next) => {
	ctx.body = "Hello Whatspp World";
})
router.get('/webhook', controller.varifyWebhook)

module.exports  = router