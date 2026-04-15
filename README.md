# Vue3 AI ChatBot 🤖

一个基于 Vue3 + Express + OpenAI 的 AI 聊天应用

## ✨ 功能特性

- 💬 实时聊天界面
- 🤖 集成 OpenAI API
- 🎨 响应式设计
- ⚡ 快速的用户体验
- 📱 支持移动设备
- 💾 消息历史记录

## 🛠️ 技术栈

**前端:**
- Vue 3 (Composition API)
- Pinia (状态管理)
- Axios (HTTP 客户端)
- Vite (构建工具)

**后端:**
- Express.js
- OpenAI API
- CORS
- dotenv (环境变量)

## 📦 快速开始

### 前置条件

- Node.js 16+
- npm 或 yarn
- OpenAI API Key

### 安装步骤

1. **克隆仓库**

\`\`\`bash
git clone https://github.com/myler123/vue3-ai-chatbot.git
cd vue3-ai-chatbot
\`\`\`

2. **安装依赖**

\`\`\`bash
# 前端依赖
npm install

# 后端依赖
cd server
npm install
cd ..
\`\`\`

3. **配置环境变量**

\`\`\`bash
# 复制示例文件
cp server/.env.example server/.env

# 编辑 server/.env，添加你的 OpenAI API Key
# OPENAI_API_KEY=sk-xxx...
\`\`\`

4. **启动应用**

\`\`\`bash
# 终端 1: 启动后端服务器
cd server
npm start

# 终端 2: 启动前端开发服务器（新建终端）
npm run dev
\`\`\`

5. **访问应用**

打开浏览器访问：http://localhost:5173

## 🚀 部署

### 前端部署 (Vercel/Netlify)

\`\`\`bash
npm run build
# 上传 dist 文件夹
\`\`\`

### 后端部署 (Railway/Heroku)

\`\`\`bash
cd server
npm start
\`\`\`

## 📝 API 文档

### POST /api/chat

发送聊天消息

**请求:**

\`\`\`json
{
  "message": "你好，你是谁？"
}
\`\`\`

**响应:**

\`\`\`json
{
  "reply": "你好！我是一个由 OpenAI 驱动的 AI 助手...",
  "timestamp": "2026-04-15T01:35:34Z"
}
\`\`\`

## 🎨 项目结构

\`\`\`
vue3-ai-chatbot/
├── src/
│   ├── components/
│   │   ├── ChatBox.vue      # 聊天消息框
│   │   └── InputBox.vue     # 输入框
│   ├── stores/
│   │   └── chatStore.js     # Pinia 状态管理
│   ├── api/
│   │   └── chatApi.js       # API 调用模块
│   ├── App.vue              # 主应用组件
│   └── main.js              # 应用入口
├── server/
│   ├── index.js             # Express 服务器
│   ├── package.json
│   └── .env.example
├── index.html
├── vite.config.js
├── package.json
└── README.md
\`\`\`

## 🐛 故障排除

### 连接失败

检查后端服务器是否运行在 \`http://localhost:3000\`

\`\`\`bash
curl http://localhost:3000/api/health
\`\`\`

### API Key 错误

确保你的 OpenAI API Key 正确配置在 \`server/.env\` 中

### CORS 错误

后端已配置 CORS，如果仍有问题，检查前端 \`vite.config.js\` 中的代理配置

## 📄 许可证

MIT

## 👨‍💻 作者

Created by myler123

---

**Happy Coding! 🚀**