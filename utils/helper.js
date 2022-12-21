const services  = {
  createId: (text, len = 16) => text.toLowerCase().replace(/[^a-z0-9\s]/ig, "").replace(/ /ig, "_").substring(0,len),
  capitalCase: (text = "") => text.replace(/\_/ig, " ").split(" ").map(char => `${char[0].toUpperCase()}${char.substring(1)}`).join(" ")
}

module.exports = services