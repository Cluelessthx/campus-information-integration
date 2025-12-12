const express = require('express')
const axios = require('axios')
const router = express.Router()

const API_KEY = '5988a67caf0e42b394d264d5333412bc'
const LOCATION = '101020100' // 上海
const BASE_URL = 'https://devapi.qweather.com/v7'

const cache = { now: null, forecast: null, indices: null, ts: 0 }
const CACHE_TTL = 10 * 60 * 1000 // 10分钟缓存

const fetchWeather = async () => {
  const now = Date.now()
  if (cache.ts && now - cache.ts < CACHE_TTL) {
    return cache
  }

  try {
    const [nowRes, forecastRes, indicesRes] = await Promise.all([
      axios.get(`${BASE_URL}/weather/now`, { params: { key: API_KEY, location: LOCATION } }),
      axios.get(`${BASE_URL}/weather/7d`, { params: { key: API_KEY, location: LOCATION } }),
      axios.get(`${BASE_URL}/indices/1d`, { params: { key: API_KEY, location: LOCATION, type: '3,5' } })
    ])

    cache.now = nowRes.data.code === '200' ? nowRes.data.now : null
    cache.forecast = forecastRes.data.code === '200' ? forecastRes.data.daily : null
    cache.indices = indicesRes.data.code === '200' ? indicesRes.data.daily : null
    cache.ts = now
  } catch (e) {
    console.error('[WEATHER] API请求失败:', e.message)
  }

  return cache
}

router.get('/now', async (req, res) => {
  const data = await fetchWeather()
  if (!data.now) {
    return res.json({ code: 1, msg: '获取天气失败' })
  }
  res.json({ code: 0, data: data.now })
})

router.get('/forecast', async (req, res) => {
  const data = await fetchWeather()
  if (!data.forecast) {
    return res.json({ code: 1, msg: '获取预报失败' })
  }
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const forecast = data.forecast.slice(0, 7).map((d, i) => {
    const date = new Date(d.fxDate)
    return {
      date: i === 0 ? '今天' : i === 1 ? '明天' : days[date.getDay()],
      fxDate: d.fxDate,
      tempMin: d.tempMin,
      tempMax: d.tempMax,
      textDay: d.textDay,
      textNight: d.textNight,
      iconDay: d.iconDay
    }
  })
  res.json({ code: 0, data: forecast })
})

router.get('/indices', async (req, res) => {
  const data = await fetchWeather()
  if (!data.indices) {
    return res.json({ code: 1, msg: '获取生活指数失败' })
  }
  res.json({ code: 0, data: data.indices })
})

module.exports = router
