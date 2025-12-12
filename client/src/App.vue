<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { HomeFilled, Calendar, Sunny, School, Fold, Expand } from '@element-plus/icons-vue'

const isCollapse = ref(false)
const route = useRoute()
</script>

<template>
  <el-container class="layout-container">
    <el-aside :width="isCollapse ? '64px' : '200px'" class="aside">
      <div class="logo">
        <span v-if="!isCollapse">校园助手</span>
        <span v-else>🎓</span>
      </div>
      <el-menu
        :default-active="route.path"
        :collapse="isCollapse"
        router
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409eff"
      >
        <el-menu-item index="/">
          <el-icon><HomeFilled /></el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/schedule">
          <el-icon><Calendar /></el-icon>
          <span>课表</span>
        </el-menu-item>
        <el-menu-item index="/weather">
          <el-icon><Sunny /></el-icon>
          <span>天气</span>
        </el-menu-item>
        <el-menu-item index="/classroom">
          <el-icon><School /></el-icon>
          <span>教室</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="header">
        <el-icon class="collapse-btn" @click="isCollapse = !isCollapse">
          <Fold v-if="!isCollapse" />
          <Expand v-else />
        </el-icon>
        <span class="title">校园信息聚合平台</span>
      </el-header>
      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style>
html, body, #app {
  margin: 0;
  padding: 0;
  height: 100%;
}

.layout-container {
  height: 100vh;
}

.aside {
  background-color: #304156;
  transition: width 0.3s;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 18px;
  font-weight: bold;
  border-bottom: 1px solid #3d4a5a;
}

.header {
  background: #fff;
  display: flex;
  align-items: center;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  padding: 0 20px;
}

.collapse-btn {
  font-size: 20px;
  cursor: pointer;
  margin-right: 20px;
}

.title {
  font-size: 16px;
  font-weight: 500;
}

.main {
  background: #f5f7fa;
  padding: 20px;
}

.el-menu {
  border-right: none;
}
</style>
