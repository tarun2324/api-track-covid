const API = require("./api")
const baseUrl = process.env.WHATSAPP_API_BASE_URL
const { createId } = require("../utils/helper")
// params_types: [
//   {
//     type: "text",
//     text: "Tarun",
//   },
// ]

var services = {
	send_message: function (to, message, type = "text", template = "", params) {
		return API(true).post(
			`${baseUrl}/${process.env.WHATSAPP_API_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
			{
				messaging_product: "whatsapp",
				to: to,
				type: type,
				text: {
					body: message,
				},
				// template: {
				// 	name: template,
				// 	language: {
				// 		code: "en_US",
				// 	},
				// 	components: [
				// 		{
				// 			type: "body",
				// 			parameters: params,
				// 		},
				// 	],
				// },
			}
		)
	},
	single_correct_question: (text, action, image) => {
		return {
			messaging_product: "whatsapp",
			type: 'interactive',
			interactive: {
				action: {
					button: action.button,
					sections: [{rows: action.options.map(el => ({id: createId(el), title: el}))}]
				},
				body: {text},
				footer: {
					text: "Send 'Next' if you want to skip this question."
				},
				type: "list"
			}
		}
	},
	send_response: (messages) => {
		let message = messages.find(el => el.id)
		const {from, context, type} = message
		if (type === "interactive") {
			if (message.interactive.list_reply.title == "162") {
				this.send_reply(from, "Correct")
			} else {
				this.send_reply(from, "Incorrect, correct answer is 162")
			}
		}
	},
	send_reply: (to, message) => {
		return API(true).post(
			`${baseUrl}/${process.env.WHATSAPP_API_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`
		,{
			messaging_product: "whatsapp",
			type: "text",
			recipient_type: "individual",
			to: to,
			"text": {
					"preview_url": false,
					"body": message
			}
		})
	},
	send_interactive_message: (to, question) => {
		return API(true).post(
			`${baseUrl}/${process.env.WHATSAPP_API_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
			{
				messaging_product: "whatsapp",
				to: to,
				type:'interactive',
				interactive: {
					action: {
						button: "Single Correct",
						sections: [
							{
								"rows": [
									{
									 "id":"alpha_beta_gamma_delta",
									 "title": "172",
									 },
									{
									 "id":"alpha_beta_gamma",
									 "title": "162",
									 },
									{
									 "id":"alpha_beta",
									 "title": "127",
									 },
									{
									 "id":"alpha",
									 "title": "156",
									 },
								]
							}
						]
					},
					body: {
						text: question
					},
					footer: {
						text: "Send 'next' if you want to skip this question."
					},
					type: "list"
				},
			}
		)
	}
}

module.exports = services
