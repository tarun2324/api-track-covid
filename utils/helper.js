const services  = {
  createId: (text, len = 16) => text.toLowerCase().replace(/[^A-Za-z0-9\s]/ig, "").replace(/ /ig, "_").substring(0,len)
}

module.exports = services