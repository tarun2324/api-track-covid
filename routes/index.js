const Router = require("koa-router")
const covidRoutes = require("./mainRoutes")
const whatsappRoutes = require("./whatsapp")

const router = new Router()

router.use("/whatsapp", whatsappRoutes.routes())
// Base Routes for other app
router.use("", covidRoutes.routes())

module.exports = router