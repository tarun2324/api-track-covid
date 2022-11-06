const OPTIONS = {
	credentials: "include",
	headers: {
		"Content-Type": "application/json",
	},
}
const PREFIX = "/"

const joinUrl = (url = "") => (url.indexOf("://") > -1 ? url : PREFIX + url)
const addToken = (options) => {
	const copy = JSON.parse(JSON.stringify(options))
	copy.headers.Authorization = `Bearer ${process.env.WHATSAPP_APP_TOKEN}`
	return copy
}

const myFetch = (url, method, data, options = {}, access_token = false) => {
	let joinedUrl = joinUrl(url)
	let joinedOptions = { ...OPTIONS, ...options }
  // TODO update this as a chain function
	if (access_token) {
		joinedOptions = addToken(joinedOptions)
	}
	return fetch(joinedUrl, {
		...joinedOptions,
		method,
		body: data ? JSON.stringify(data) : undefined,
	})
		.then((res) => {
			if (res.status >= 200 && res.status < 300) {
				return res
					.text()
					.then((text) => (text ? JSON.parse(text) : { success: true }))
			}
			return res.text()
		})
		.catch((err) => {
			if (err.message === "The user aborted a request.") {
				throw err
			}
			return { error: true }
		})
}

const API = (access_token) => {
	return {
		get: (url, data, options) => myFetch(url, "GET", data, options, access_token),
		post: (url, data, options) => myFetch(url, "POST", data, options, access_token),
		put: (url, data, options) => myFetch(url, "PUT", data, options, access_token),
		delete: (url, data, options) => myFetch(url, "DELETE", data, options, access_token),
    withToken: () => {
      // TODO
    }
	}
}

const withToken = () => {
  return 
} 

module.exports = API
