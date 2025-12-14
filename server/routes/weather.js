const express = require('express')
const axios = require('axios')
const router = express.Router()

// 高德天气API配置 - 请替换为你自己的Key
// 申请地址: https://console.amap.com/dev/key/app (选择Web服务类型)
const API_KEY = 'YOUR_AMAP_KEY_HERE'
const CITY_CODE = '310000' // 上海市adcode
const BASE_URL = 'https://restapi.amap.com/v3/weather/weatherInfo'

const cache = { now: null, forecast: null, ts: 0 }
const CACHE_TTL = 10 * 60 * 1000 // 10分钟缓存

const fetchWeather = async () => {
  const now = Date.now()
  if (cache.ts && now - cache.ts < CACHE_TTL && cache.now && cache.forecast) {
    return cache
  }

  try {
    const [liveRes, forecastRes] = await Promise.all([
      axios.get(BASE_URL, { params: { key: API_KEY, city: CITY_CODE, extensions: 'base' } }),
      axios.get(BASE_URL, { params: { key: API_KEY, city: CITY_CODE, extensions: 'all' } })
    ])

    // 高德API status=1表示成功
    if (liveRes.data.status === '1' && liveRes.data.lives?.length) {
      const live = liveRes.data.lives[0]
      cache.now = {
        temp: live.temperature,
        text: live.weather,
        humidity: live.humidity,
        windDir: live.winddirection,
        windScale: live.windpower,
        reportTime: live.reporttime
      }
    }

    if (forecastRes.data.status === '1' && forecastRes.data.forecasts?.length) {
      const forecast = forecastRes.data.forecasts[0]
      cache.forecast = forecast.casts || []
    }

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
  if (!data.forecast || !data.forecast.length) {
    return res.json({ code: 1, msg: '获取预报失败' })
  }
  const dayNames = ['今天', '明天', '后天', '大后天']
  const forecast = data.forecast.map((d, i) => ({
    date: dayNames[i] || `第${i + 1}天`,
    fxDate: d.date,
    tempMin: d.nighttemp,
    tempMax: d.daytemp,
    textDay: d.dayweather,
    textNight: d.nightweather,
    windDay: d.daywind,
    windPower: d.daypower
  }))
  res.json({ code: 0, data: forecast })
})

// 高德天气API不提供生活指数，返回空数据
router.get('/indices', async (req, res) => {
  res.json({ code: 0, data: [], msg: '高德API暂不支持生活指数' })
})

module.exports = router
