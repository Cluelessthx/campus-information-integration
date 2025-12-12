<script setup>
import { ref, onMounted } from 'vue'
import { Calendar, Sunny, School } from '@element-plus/icons-vue'
import api from '../api'

const weather = ref(null)
const todaySchedule = ref([])
const freeRooms = ref([])

onMounted(async () => {
  try {
    const [weatherRes, scheduleRes, roomRes] = await Promise.all([
      api.get('/weather/now'),
      api.get('/schedule/' + new Date().getDay()),
      api.get('/classroom/free')
    ])
    weather.value = weatherRes.data.data
    todaySchedule.value = scheduleRes.data.data
    freeRooms.value = roomRes.data.data.slice(0, 3)
  } catch (e) {
    console.error('数据加载失败', e)
  }
})
</script>

<template>
  <div class="home">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card class="card weather-card">
          <template #header>
            <div class="card-header">
              <el-icon><Sunny /></el-icon>
              <span>今日天气</span>
            </div>
          </template>
          <div v-if="weather" class="weather-content">
            <div class="temp">{{ weather.temp }}°C</div>
            <div class="desc">{{ weather.text }}</div>
            <div class="detail">体感 {{ weather.feelsLike }}°C · 湿度 {{ weather.humidity }}%</div>
          </div>
          <el-skeleton v-else :rows="3" animated />
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card class="card">
          <template #header>
            <div class="card-header">
              <el-icon><Calendar /></el-icon>
              <span>今日课程</span>
            </div>
          </template>
          <div v-if="todaySchedule.length">
            <div v-for="course in todaySchedule" :key="course.id" class="course-item">
              <span class="course-name">{{ course.name }}</span>
              <span class="course-room">{{ course.room }}</span>
            </div>
          </div>
          <el-empty v-else description="今日无课" :image-size="60" />
        </el-card>
      </el-col>

      <el-col :span="8">
        <el-card class="card">
          <template #header>
            <div class="card-header">
              <el-icon><School /></el-icon>
              <span>空闲教室</span>
            </div>
          </template>
          <div v-if="freeRooms.length">
            <el-tag v-for="room in freeRooms" :key="room.id" class="room-tag">
              {{ room.name }} ({{ room.capacity }}人)
            </el-tag>
          </div>
          <el-empty v-else description="暂无空闲教室" :image-size="60" />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.home {
  padding: 10px;
}

.card {
  height: 220px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
}

.weather-content {
  text-align: center;
}

.temp {
  font-size: 48px;
  font-weight: 300;
  color: #409eff;
}

.desc {
  font-size: 18px;
  margin: 8px 0;
}

.detail {
  color: #909399;
  font-size: 14px;
}

.course-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #ebeef5;
}

.course-item:last-child {
  border-bottom: none;
}

.course-name {
  font-weight: 500;
}

.course-room {
  color: #909399;
}

.room-tag {
  margin: 4px;
}
</style>
