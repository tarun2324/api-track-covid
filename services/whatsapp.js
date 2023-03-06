const API = require("./api")
const baseUrl = process.env.WHATSAPP_API_BASE_URL
const { createId, capitalCase } = require("../utils/helper")
const emoji = require("../constants/emoji")
const FIXED_TEXT = require("../constants/fixedText")
const { getQuestion, getSubjectList } = require("../models/questionBank")
const {
	logSentQuestion,
	getQuestionFromWamid,
	updateQuestionResponse,
} = require("../models/userQuestionLog")
const LINK = "https://pps.whatsapp.net/v/t61.24694-24/72200242_189780462184428_3906674077778702092_n.jpg?stp=dst-jpg_s96x96&ccb=11-4&oh=01_AdRfLrqyG2cNd6S_5LgQxs1eLGL7lRugpOA_bCQxOdL5fA&oe=63B9780F"
// params_types: [
//   {
//     type: "text",
//     text: "Tarun",
//   },
// ]

// {
// 	"messaging_product": "whatsapp",
// 	"contacts": [
// 			{
// 					"input": "919717268313",
// 					"wa_id": "919717268313"
// 			}
// 	],
// 	"messages": [
// 			{
// 					"id": "wamid.HBgMOTE5NzE3MjY4MzEzFQIAERgSRjcwMUE5MERFNEM4RDI5RjlBAA=="
// 			}
// 	]
// }
const send = async (to, messageObject) => {
	return await API(true).post(
		`${baseUrl}/${process.env.WHATSAPP_API_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
		{
			to,
			...messageObject,
		}
	)
}

const sendTestMessage = async () => {
	let to = "919717268313"
	let msgObject = {
		messaging_product: "whatsapp",
		recipient_type: "individual",
		to: to,
		type: "image",
		image: {
			link: "https://pps.whatsapp.net/v/t61.24694-24/72200242_189780462184428_3906674077778702092_n.jpg?stp=dst-jpg_s96x96&ccb=11-4&oh=01_AdRfLrqyG2cNd6S_5LgQxs1eLGL7lRugpOA_bCQxOdL5fA&oe=63B9780F",
			caption: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. \r\n rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing \n neque sed ipsum. Nam quam nunc, blandit ve"
		},
		// text: {
		// 	body: "test test"
		// }
	}
	return send(to, msgObject)
}

const send_message = async (
	to,
	message,
	type = "text",
	template = "",
	params
) => {
	let res = await API(true).post(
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

const singleCorrectObject = (text, action, footer_text = "Send 'Next' to skip and 'Hi' to reselect subject.", image) => {
	let object = {
		messaging_product: "whatsapp",
		type: "interactive",
		interactive: {
			action: {
				button: action.button,
				sections: [{ rows: action.options }],
			},
			body: { text },
			type: "list",
		}
	}
	if (footer_text) {
		object['footer'] = {
			text: footer_text,
		}
	}
	return object
}

const sendQuestion = async (to, subject) => {
	let ques = await getQuestion(subject)
	const { id, body, options } = ques
	let questionBody = singleCorrectObject(body, {
		button: "Single Correct",
		options: JSON.parse(options),
	}, FIXED_TEXT.question_footer)
	let res = await send(to, questionBody)
	if (!res || !res.messages) {
		console.log("Error sendQuestion", res)
		return null
	}
	await logSentQuestion(to, id, res.messages[0].id)
	return res
}

const sendSubjectSelection = async (from) => {
	let subjectList = await getSubjectList()
	let msgObject = singleCorrectObject(FIXED_TEXT.select_subject, {
		button: "Select Subject",
		options: subjectList.map(el => ({id: el.subject, title: capitalCase(el.subject)}))
	})
	let res = await send(from, msgObject)
	if (!res || !res.messages) {
		console.log("Error sendQuestion", res)
		return null
	}
	return res
}

const checkResponse = async (messages) => {
	let message = messages.find((el) => el.id)
	const { from, context, type, interactive, text } = message
	let subjectList = (await getSubjectList()).map(el => capitalCase(el.subject))
	let reply = text?.body || interactive?.list_reply?.title
	if (interactive?.list_reply?.title  || text.body) {
		if (subjectList.includes(reply)) {
			return await sendQuestion(from, createId(reply, 50))
		}
	}
	if (context && context.id) {
		let question = await getQuestionFromWamid(context.id)
		if (question) {
			await updateQuestionResponse(interactive.list_reply.id, context.id)
			let responseText
			if (interactive.list_reply.id == question.correct_option) {
				responseText = `${emoji.correct} Correct`
			} else {
				responseText = `${emoji.incorrect} Incorrect, correct answer is ${
					JSON.parse(question.options).find(
						(el) => el.id === question.correct_option
					)?.title
				}`
			}
			await send_message(from, responseText)
			await sendQuestion(from, question.subject)
		}
	} else if (type === "text") {
		// Handle case to select subject
		if (text.body.toLowerCase().trim() === "next") {
			const selectedSubject = await getUserSelectedSubject(from)
			await sendQuestion(from, "maths")
		}
		if (text.body.toLowerCase().trim() === "hi") {
			await sendSubjectSelection(from)
			console.log("TODO Subject Selection");
		}
	}
	return true
}

// {
//     id: 1,
//     body: 'The probability of selecting a rotten apple randomly from a heap of 900 apples is 0·18. What is the number of rotten apples in the heap ?',
//     subject: 'maths',
//     tags: null,
//     options: '[{"id":"172","title":172},{"id":"162","title":162},{"id":"127","title":127},{"id":"156","title":156}]',
//     correct_option: '162'
//   }
var services = {
	send_message,
	sendQuestion,
	checkResponse,
	sendTestMessage,
	// send_reply: (to, message) => {
	// 	return API(true).post(
	// 		`${baseUrl}/${process.env.WHATSAPP_API_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`
	// 	,{
	// 		messaging_product: "whatsapp",
	// 		type: "text",
	// 		recipient_type: "individual",
	// 		to: to,
	// 		"text": {
	// 				"preview_url": false,
	// 				"body": message
	// 		}
	// 	})
	// },
	send_interactive_message: (to, question) => {
		return API(true).post(
			`${baseUrl}/${process.env.WHATSAPP_API_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
			{
				messaging_product: "whatsapp",
				to: to,
				type: "interactive",
				interactive: {
					action: {
						button: "Single Correct",
						sections: [
							{
								rows: [
									{
										id: "alpha_beta_gamma_delta",
										title: "172",
									},
									{
										id: "alpha_beta_gamma",
										title: "162",
									},
									{
										id: "alpha_beta",
										title: "127",
									},
									{
										id: "alpha",
										title: "156",
									},
								],
							},
						],
					},
					body: {
						text: question,
					},
					footer: {
						text: "Send 'next' if you want to skip this question.",
					},
					type: "list",
				},
			}
		)
	},
}

module.exports = services
