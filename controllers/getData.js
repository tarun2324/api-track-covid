var axios = require('axios');
var cheerio = require('cheerio');

exports.get_data_dynamic = async (ctx, next) => {
	let url = "https://www.mohfw.gov.in/"
	const tableSelector = process.env.TABLE_SELECTOR || ""
	const html = await axios.get(url)
	const $ = cheerio.load(html.data);
	let output= []
	$('tbody tr').each((index, el) => {
     	output.push({index: index, "value": "hello"});
	})
  ctx.body = output
}

exports.get_data_direct = async(ctx, next) => {
  const response = await axios.get('https://www.mohfw.gov.in/data/datanew.json')

  ctx.body = response.data
}

exports.get_data = async(ctx, next) => {
  const html = await axios.get('https://www.mohfw.gov.in/');
  const $ = await cheerio.load(html.data);
  let data = [];

  $('.header-top .container').each((i, elem) => {
      data.push({
        image: $(elem).find('td'),
        title: $(elem).find('td'),
        excerpt: $(elem).find('td'),
        link: $(elem).find('td'),
      })
  });

  ctx.body = data
}