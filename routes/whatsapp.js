const Router = require("koa-router")
const controller = require('../controllers/whatsappController')

const router = new Router()
router.get('/', async (ctx, next) => {
	ctx.body = "Hello Whatspp World";
})
router.get('/webhook', controller.varifyWebhook)
router.post('/webhook', controller.handleWebhook)
router.post('/test-message', controller.sendMessage)

module.exports  = router