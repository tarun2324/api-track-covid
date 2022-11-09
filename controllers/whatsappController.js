const API = require("../services/api")
const whatsappService = require('../services/whatsapp')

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
    let response = API(true).post(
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
      }
    )
    ctx.body = response
  },
  logMessages: async (ctx) => {
    const body = ctx.request.body
    const {id, changes} = body.entry[0]
    const {value, field} = changes[0]
    if (field === "messages" && value.messages) { // Got with messages subcription
      let res = await whatsappService.send_interactive_message(value.messages[0].from, 
        "The probability of selecting a rotten apple randomly from a heap of 900 apples is 0·18. What is the number of rotten apples in the heap ?")
      console.log(res);
      return ctx.body = res
    } 

    console.log(JSON.stringify(body.entry));
    ctx.body = body
  }
}

module.exports = controller

