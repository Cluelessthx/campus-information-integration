<script setup>
import { ref, onMounted } from 'vue'
import { Location } from '@element-plus/icons-vue'
import api from '../api'

const now = ref(null)
const forecast = ref([])
const indices = ref([])
const loading = ref(true)
const city = '上海'

onMounted(async () => {
  try {
    const [nowRes, forecastRes, indicesRes] = await Promise.all([
      api.get('/weather/now'),
      api.get('/weather/forecast'),
      api.get('/weather/indices')
    ])
    now.value = nowRes.data.data
    forecast.value = forecastRes.data.data || []
    indices.value = indicesRes.data.data || []
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="weather" v-loading="loading">
    <el-row :gutter="20">
      <el-col :span="10">
        <el-card class="now-card">
          <div v-if="now" class="now-content">
            <div class="location">
              <el-icon><Location /></el-icon>
              <span>{{ city }}</span>
            </div>
            <div class="temp">{{ now.temp }}°</div>
            <div class="text">{{ now.text }}</div>
            <el-divider />
            <el-descriptions :column="2" size="small" border>
              <el-descriptions-item label="体感温度">{{ now.feelsLike }}°C</el-descriptions-item>
              <el-descriptions-item label="相对湿度">{{ now.humidity }}%</el-descriptions-item>
              <el-descriptions-item label="风向">{{ now.windDir }}</el-descriptions-item>
              <el-descriptions-item label="风力">{{ now.windScale }}级</el-descriptions-item>
              <el-descriptions-item label="气压">{{ now.pressure }}hPa</el-descriptions-item>
              <el-descriptions-item label="能见度">{{ now.vis }}km</el-descriptions-item>
            </el-descriptions>
          </div>
        </el-card>
      </el-col>

      <el-col :span="14">
        <el-card>
          <template #header>
            <span>7日天气预抠</span>
          </template>
          <div class="forecast">
            <div v-for="(item, i) in forecast" :key="i" class="forecast-item">
              <div class="date">{{ item.date }}</div>
              <div class="fxdate">{{ item.fxDate }}</div>
              <div class="text">{{ item.textDay }}</div>
              <div class="temp-range">
                <span class="high">{{ item.tempMax }}°</span>
                <span class="low">{{ item.tempMin }}°</span>
              </div>
            </div>
          </div>
        </el-card>

        <el-card class="indices-card">
          <template #header>生活指数</template>
          <div v-if="indices.length" class="indices">
            <div v-for="item in indices" :key="item.type" class="index-item">
              <div class="index-name">{{ item.name }}</div>
              <el-tag :type="item.level <= 2 ? 'success' : item.level <= 3 ? 'warning' : 'danger'" size="small">
                {{ item.category }}
              </el-tag>
              <div class="index-text">{{ item.text }}</div>
            </div>
          </div>
          <el-empty v-else description="暂无数据" :image-size="60" />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.weather { padding: 10px; }
.now-card { height: 100%; }
.now-content { text-align: center; padding: 20px 10px; }
.location { display: flex; align-items: center; justify-content: center; gap: 4px; color: #606266; margin-bottom: 10px; }
.temp { font-size: 80px; font-weight: 200; color: #409eff; line-height: 1; }
.text { font-size: 24px; margin: 10px 0 20px; color: #303133; }
.forecast { display: flex; justify-content: space-between; overflow-x: auto; gap: 8px; }
.forecast-item { text-align: center; padding: 12px 8px; min-width: 70px; border-radius: 8px; background: #f5f7fa; }
.forecast-item:first-child { background: #ecf5ff; }
.date { font-weight: 500; color: #303133; }
.fxdate { font-size: 12px; color: #909399; margin: 4px 0; }
.temp-range { margin-top: 8px; }
.high { color: #f56c6c; font-weight: 500; }
.low { color: #409eff; margin-left: 8px; }
.indices-card { margin-top: 20px; }
.indices { display: flex; flex-direction: column; gap: 16px; }
.index-item { padding: 12px; background: #f5f7fa; border-radius: 8px; }
.index-name { font-weight: 500; margin-bottom: 8px; }
.index-text { margin-top: 8px; font-size: 14px; color: #606266; line-height: 1.5; }
</style>