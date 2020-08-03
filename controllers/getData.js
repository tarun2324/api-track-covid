const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const path = require('path')

function getChange(obj, key) {
  let curr = obj[`new_${key}`]
  let prev = obj[key]
  let change = curr - prev
  let percentage = prev === 0 ? 0 : Math.round((change / prev) * 10000) / 100
  return { [`${key}_change`]: change, [`${key}_percentage`]: percentage }
}

function getFileData(file, absolute = false) {
  if (!absolute) {
    file = '../storage/app/' + file
  }
  return JSON.parse(fs.readFileSync(path.resolve(__dirname, file)))
}

exports.get_data_direct = async (ctx, next) => {
  const lastUpdateDates = getFileData('timestamp.json')
  let api_url = process.env.API_URL_GOV + 'data/datanew.json'
  const response = await axios.get(api_url)
  let lastModifiedApi = Date.parse(response.headers['last-modified'])
  let cases_data = {}
  if (lastModifiedApi > lastUpdateDates.api) {
    let allStates = response.data.map((value, index) => {
      if (value.sno == '11111') {
        cases_data.overall = {
          active_per: ((value.new_active / value.new_positive) * 100).toFixed(
            2
          ),
          cured_per: (
            (value.new_cured / value.new_positive) *
            100
          ).toFixed(2),
          death_per: ((value.new_death / value.new_positive) * 100).toFixed(2),
        }
      }
      return {
        ...value,
        sno: value.sno > 50 ? '' : index + 1,
        ...getChange(value, 'active'),
        ...getChange(value, 'cured'),
        ...getChange(value, 'death'),
        ...getChange(value, 'positive'),
      }
    })
    cases_data.state_wise = allStates
    // lastModifiedApi + 1000, if data is not updated lastModifiedApi will always be less than this
    lastUpdateDates.api = lastModifiedApi + 1000
    fs.writeFileSync(
      path.resolve(__dirname, '../storage/app/api.json'),
      JSON.stringify(cases_data)
    )
  } else {
    cases_data = getFileData('api.json')
  }

  const html = await axios.get(process.env.API_URL_GOV)
  let lastModifiedScrapper = Date.parse(html.headers['last-modified'])
  let scrapper = {}
  if (lastModifiedScrapper > lastUpdateDates.scrapper) {
    const $ = await cheerio.load(html.data)
    let error = null
    try {
      scrapper.total_cases = $('.header-bar').find('marquee span').text()
    } catch (e) {
      // Log e
      error = e
      console.log(e)
    }
    scrapper.updates = []
    try {
      $('#latest-update')
        .find('.update-box p')
        .each(function (i, elem) {
          let date = $(elem).children().first().text()
          let anchor = $(elem).children().last()
          let text = anchor.text().trim()
          let href = anchor.attr('href')
          scrapper.updates.push({
            date,
            text,
            href,
          })
        })
    } catch (e) {
      error = e
      console.log(e)
    }
    if (!error) {
      fs.writeFileSync(
        path.resolve(__dirname, '../storage/app/scrapper.json'),
        JSON.stringify(scrapper)
      )
      lastUpdateDates.scrapper = lastModifiedScrapper + 1000
    } else {
      scrapper = getFileData('scrapper.json')
    }
  } else {
    scrapper = getFileData('scrapper.json')
  }
  fs.writeFileSync(path.resolve(__dirname, '../storage/app/timestamp.json'), JSON.stringify(lastUpdateDates))
  var dateUTC = new Date(lastUpdateDates.api);
  var dateUTC = dateUTC.getTime() 
  var dateIST = new Date(dateUTC);
  //date shifting for IST timezone (+5 hours and 30 minutes)
  dateIST.setHours(dateIST.getHours() + 5); 
  dateIST.setMinutes(dateIST.getMinutes() + 30);

  ctx.body = { cases_data, scrapper, last_update_date:  dateIST.toString()}
}
