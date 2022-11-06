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
			},
			{
				addToken: true,
			}
		)
	},
}

module.exports = services
