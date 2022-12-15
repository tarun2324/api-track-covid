const API = require("./api")
const baseUrl = process.env.WHATSAPP_API_BASE_URL
const { createId } = require("../utils/helper")
const emoji = require('../constants/emoji')
// params_types: [
//   {
//     type: "text",
//     text: "Tarun",
//   },
// ]
const send_message = (to, message, type = "text", template = "", params) => {
	return API(true).post(
		`${baseUrl}/${process.env.WHATSAPP_API_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
		{
			messaging_product: "whatsapp",
			recipient_type: "individual",
			to: to,
			type: type,
			text: {
				body: message,
			},
		}
	)
}

var services = {
	send_message,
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
		// context will be used to check the question and get correct answer
		if (type === "interactive") {
			if (message.interactive.list_reply.title == "162") {
				send_message(from, `${emoji.correct} Correct`)
			} else {
				send_message(from, `${emoji.incorrect} Incorrect, correct answer is 162`)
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
