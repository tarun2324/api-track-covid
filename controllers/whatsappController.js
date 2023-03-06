const emoji = require("../constants/emoji")
const API = require("../services/api")
const whatsappService = require('../services/whatsapp')
const db = require('../models/userQuestionLog')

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
  sendMessage: async (ctx) => {
    const body = ctx.request.body
    // let data = await db.getUserSelectedSubject("919717268313")
    const res = await whatsappService.checkResponse(body)
    // const res= await whatsappService.sendTestMessage()

    ctx.body = {
      success: res
    }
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
  handleWebhook: async (ctx) => {
    try {
      const body = ctx.request.body
      const {changes} = body.entry[0]
      const {value, field} = changes[0]
      if (field === "messages" && value.messages && !value.statuses) { // Got with messages subcription
        let res = await whatsappService.checkResponse(value.messages)
        return ctx.body = res
      }
  
      ctx.body = body
    } catch (error) {
      console.log( "Webhook Error", error);
    }
  }
}

module.exports = controller

