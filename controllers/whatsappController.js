const API = require("../services/api")

const controller = {
  varifyWebhook: async (ctx) => {
    const query = ctx.request.query
    if (query['hub.verify_token'] !== process.env.WHATSAPP_API_VERIFY_TOKEN) {
      ctx.status = 403
      return ctx.body = {
        success: false,
      }
    }
    ctx.body = query['hub.challenge']
  },
  
  messageApi: async (ctx) => {
    const { to, template, params } = ctx.request.body
    let response = API.post(
      process.env.API_URL_WHATSAPP,
      {
        messaging_product: "whatsapp",
        to: to,
        type: "template",
        template: {
          name: template,
          language: {
            code: "en_US",
          },
          components: [
            {
              type: "body",
              parameters: [
                {
                  type: "text",
                  text: params[0],
                },
              ],
            },
          ],
        },
      },
      {
        addToken: true,
      }
    )
    ctx.body = response
  },
  logMessages: async (ctx) => {
    const body = ctx.request.body
    console.log(JSON.stringify(body.entry));
    ctx.body = body
  }
}

module.exports = controller

