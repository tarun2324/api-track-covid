const API = require("./api")
const baseUrl = process.env.WHATSAPP_API_BASE_URL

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
	send_interactive_message: (to, message) => {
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
						text: message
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
