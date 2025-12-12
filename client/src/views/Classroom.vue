<script setup>
import { ref, onMounted } from 'vue'
import api from '../api'

const classrooms = ref([])
const loading = ref(true)
const filters = ref({
  status: '',
  minCapacity: ''
})

const fetchData = async () => {
  loading.value = true
  try {
    const params = new URLSearchParams()
    if (filters.value.status) params.append('status', filters.value.status)
    if (filters.value.minCapacity) params.append('minCapacity', filters.value.minCapacity)
    
    const res = await api.get('/classroom?' + params.toString())
    classrooms.value = res.data.data
  } finally {
    loading.value = false
  }
}

onMounted(fetchData)

const handleFilter = () => {
  fetchData()
}

const resetFilter = () => {
  filters.value = { status: '', minCapacity: '' }
  fetchData()
}
</script>

<template>
  <div class="classroom">
    <el-card>
      <template #header>
        <div class="header">
          <span>教室资源</span>
          <div class="filter">
            <el-select v-model="filters.status" placeholder="状态" clearable style="width: 120px">
              <el-option label="空闲" value="free" />
              <el-option label="使用中" value="occupied" />
            </el-select>
            <el-input v-model="filters.minCapacity" placeholder="最小容量" style="width: 120px" />
            <el-button type="primary" @click="handleFilter">筛选</el-button>
            <el-button @click="resetFilter">重置</el-button>
          </div>
        </div>
      </template>

      <el-table :data="classrooms" v-loading="loading" stripe>
        <el-table-column prop="name" label="教室" width="100" />
        <el-table-column prop="building" label="楼栋" width="100" />
        <el-table-column prop="capacity" label="容量" width="80">
          <template #default="{ row }">{{ row.capacity }}人</template>
        </el-table-column>
        <el-table-column label="设备">
          <template #default="{ row }">
            <el-tag v-if="row.hasProjector" size="small" type="success">投影仪</el-tag>
            <el-tag v-if="row.hasAC" size="small" type="info" style="margin-left: 4px">空调</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'free' ? 'success' : 'danger'">
              {{ row.status === 'free' ? '空闲' : '使用中' }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.classroom {
  padding: 10px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.filter {
  display: flex;
  gap: 10px;
}
</style>
