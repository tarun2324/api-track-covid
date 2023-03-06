const Router = require("koa-router")
const covidRoutes = require("./mainRoutes")
const whatsappRoutes = require("./whatsapp")
const questionBankRoutes = require("./questionBank")

const router = new Router()

router.get("/health", async (ctx) => {
	ctx.body = "Go win the world";
})
router.use("/whatsapp", whatsappRoutes.routes())
router.use("/question", questionBankRoutes.routes())
// Base Routes for other app
router.use("", covidRoutes.routes())

module.exports = router