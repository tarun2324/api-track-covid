const Router = require("koa-router")

const router = new Router()

router.get('/', async (ctx, next) => {
	ctx.body = "Hello World";
})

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