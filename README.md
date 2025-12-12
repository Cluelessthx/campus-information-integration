# 校园助手 Demo

前后端分离的校园助手应用，提供课程表、天气查询、教室查询等功能。

## 技术栈

| 端 | 技术 |
|---|---|
| 前端 | Vue 3 + Vite + Element Plus + Pinia + Vue Router |
| 后端 | Express + better-sqlite3 |

## 目录结构

```
demo/
├── client/          # 前端项目
│   ├── src/
│   │   ├── views/   # 页面组件
│   │   ├── router/  # 路由配置
│   │   └── main.js  # 入口文件
│   └── package.json
├── server/          # 后端项目
│   ├── routes/      # API 路由
│   ├── index.js     # 入口文件
│   └── package.json
└── README.md
```

## 运行步骤

### 1. 启动后端服务

```bash
cd server
npm install      # 首次运行需要安装依赖
npm run dev      # 启动服务 → http://localhost:3000
```

### 2. 启动前端开发服务器

新开终端：

```bash
cd client
npm install      # 首次运行需要安装依赖
npm run dev      # 启动 Vite → http://localhost:5173
```

### 3. 访问应用

浏览器打开 http://localhost:5173

## API 端点

| 路径 | 说明 |
|------|------|
| `/api/health` | 健康检查 |
| `/api/schedule` | 课程表 |
| `/api/weather` | 天气查询 |
| `/api/classroom` | 教室查询 |
