<script setup>
import { ref, computed, onMounted } from 'vue'
import { Plus, Edit, Delete } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import api from '../api'

const schedule = ref([])
const loading = ref(true)
const viewMode = ref('week')
const selectedDay = ref(new Date().getDay() || 7)

const days = ['', '周一', '周二', '周三', '周四', '周五', '周六', '周日']
const times = [
  { label: '第1-2节', period: '08:00-09:40', start: 1 },
  { label: '第3-4节', period: '10:00-11:40', start: 3 },
  { label: '第5-6节', period: '14:00-15:40', start: 5 },
  { label: '第7-8节', period: '16:00-17:40', start: 7 },
  { label: '第9-10节', period: '19:00-20:40', start: 9 },
]

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({
  id: null, name: '', teacher: '', room: '', day: 1, start: 1, end: 2, weeks: '1-16', color: '#409eff'
})
const colors = ['#409eff', '#67c23a', '#e6a23c', '#f56c6c', '#909399', '#b37feb', '#36cfc9']

const fetchData = async () => {
  loading.value = true
  try {
    const res = await api.get('/schedule')
    schedule.value = res.data.data
  } finally {
    loading.value = false
  }
}

onMounted(fetchData)

const getCourse = (day, start) => {
  return schedule.value.find(c => c.day === day && c.start === start)
}

const daySchedule = computed(() => {
  return schedule.value.filter(c => c.day === selectedDay.value).sort((a, b) => a.start - b.start)
})

const openAdd = () => {
  isEdit.value = false
  form.value = { id: null, name: '', teacher: '', room: '', day: 1, start: 1, end: 2, weeks: '1-16', color: '#409eff' }
  dialogVisible.value = true
}

const openEdit = (course) => {
  isEdit.value = true
  form.value = { ...course }
  dialogVisible.value = true
}

const handleSave = async () => {
  if (!form.value.name) {
    ElMessage.warning('请输入课程名称')
    return
  }
  try {
    if (isEdit.value) {
      await api.put('/schedule/' + form.value.id, form.value)
      ElMessage.success('修改成功')
    } else {
      await api.post('/schedule', form.value)
      ElMessage.success('添加成功')
    }
    dialogVisible.value = false
    fetchData()
  } catch (e) {
    ElMessage.error('操作失败')
  }
}

const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定删除该诮程？', '提示', { type: 'warning' })
    await api.delete('/schedule/' + id)
    ElMessage.success('删除成功')
    fetchData()
  } catch (e) {
    if (e !== 'cancel') ElMessage.error('删除失败')
  }
}
</script>

<template>
  <div class="schedule">
    <el-card>
      <template #header>
        <div class="header">
          <span class="title">我的课表</span>
          <div class="actions">
            <el-radio-group v-model="viewMode" size="small">
              <el-radio-button value="week">周视图</el-radio-button>
              <el-radio-button value="day">日视图</el-radio-button>
            </el-radio-group>
            <el-button type="primary" :icon="Plus" @click="openAdd">添加课稏</el-button>
          </div>
        </div>
      </template>

      <div v-if="viewMode === 'week'" class="week-view">
        <el-table :data="times" v-loading="loading" border>
          <el-table-column width="120" fixed>
            <template #header>时间</template>
            <template #default="{ row }">
              <div class="time-cell">
                <div>{{ row.label }}</div>
                <div class="period">{{ row.period }}</div>
              </div>
            </template>
          </el-table-column>
          <el-table-column v-for="d in 7" :key="d" :label="days[d]" min-width="130">
            <template #default="{ row }">
              <div v-if="getCourse(d, row.start)"
                   class="course-cell"
                   :style="{ backgroundColor: getCourse(d, row.start).color + '20', borderLeft: '3px solid ' + getCourse(d, row.start).color }"
                   @click="openEdit(getCourse(d, row.start))">
                <div class="course-name">{{ getCourse(d, row.start).name }}</div>
                <div class="course-info">{{ getCourse(d, row.start).room }}</div>
                <div class="course-info">{{ getCourse(d, row.start).teacher }}</div>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div v-else class="day-view">
        <el-select v-model="selectedDay" style="width: 120px; margin-bottom: 16px">
          <el-option v-for="d in 7" :key="d" :label="days[d]" :value="d" />
        </el-select>

        <el-timeline>
          <el-timeline-item v-for="course in daySchedule" :key="course.id" :color="course.color">
            <el-card shadow="hover" class="day-course-card">
              <div class="day-course-header">
                <span class="day-course-name">{{ course.name }}</span>
                <div>
                  <el-button :icon="Edit" circle size="small" @click="openEdit(course)" />
                  <el-button :icon="Delete" circle size="small" type="danger" @click="handleDelete(course.id)" />
                </div>
              </div>
              <div class="day-course-info">
                <span>{{ times.find(t => t.start === course.start)?.label }}</span>
                <span>{{ course.room }}</span>
                <span>{{ course.teacher }}</span>
              </div>
            </el-card>
          </el-timeline-item>
          <el-empty v-if="!daySchedule.length" description="当日无课程" />
        </el-timeline>
      </div>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑诮稏' : '添加课程'" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="课程名称" required>
          <el-input v-model="form.name" placeholder="请输入课程名称" />
        </el-form-item>
        <el-form-item label="授课教师">
          <el-input v-model="form.teacher" placeholder="请输入教师姓名" />
        </el-form-item>
        <el-form-item label="上课教室">
          <el-input v-model="form.room" placeholder="请输入教室" />
        </el-form-item>
        <el-form-item label="星期">
          <el-select v-model="form.day" style="width: 100%">
            <el-option v-for="d in 7" :key="d" :label="days[d]" :value="d" />
          </el-select>
        </el-form-item>
        <el-form-item label="节次">
          <el-col :span="11">
            <el-select v-model="form.start" placeholder="开始">
              <el-option v-for="i in 10" :key="i" :label="'第' + i + '节'" :value="i" />
            </el-select>
          </el-col>
          <el-col :span="2" style="text-align: center">-</el-col>
          <el-col :span="11">
            <el-select v-model="form.end" placeholder="结束">
              <el-option v-for="i in 10" :key="i" :label="'第' + i + '节'" :value="i" />
            </el-select>
          </el-col>
        </el-form-item>
        <el-form-item label="周次">
          <el-input v-model="form.weeks" placeholder="如: 1-16" />
        </el-form-item>
        <el-form-item label="颜色">
          <div class="color-picker">
            <span v-for="c in colors" :key="c"
                  class="color-dot"
                  :class="{ active: form.color === c }"
                  :style="{ backgroundColor: c }"
                  @click="form.color = c" />
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.schedule { padding: 10px; }
.header { display: flex; justify-content: space-between; align-items: center; }
.title { font-size: 16px; font-weight: 500; }
.actions { display: flex; gap: 12px; }
.time-cell { text-align: center; }
.period { font-size: 12px; color: #909399; margin-top: 4px; }
.course-cell {
  padding: 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}
.course-cell:hover { transform: scale(1.02); box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.course-name { font-weight: 500; margin-bottom: 4px; }
.course-info { font-size: 12px; color: #606266; }
.day-view { padding: 10px; }
.day-course-card { margin-bottom: 8px; }
.day-course-header { display: flex; justify-content: space-between; align-items: center; }
.day-course-name { font-size: 16px; font-weight: 500; }
.day-course-info { margin-top: 8px; display: flex; gap: 16px; color: #909399; font-size: 14px; }
.color-picker { display: flex; gap: 8px; }
.color-dot {
  width: 24px; height: 24px; border-radius: 50%; cursor: pointer;
  transition: transform 0.2s;
}
.color-dot:hover { transform: scale(1.1); }
.color-dot.active { box-shadow: 0 0 0 2px #fff, 0 0 0 4px currentColor; }
</style>