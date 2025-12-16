# 塔罗牌运势推演服务

一个基于Node.js和AI的塔罗牌运势推演网页服务，支持多种大语言模型API集成。

## 功能特性

- 🎴 **22张大阿卡纳牌**：完整的塔罗牌数据和含义解释
- 🎯 **交互式选牌**：用户可从22张背面朝上的卡牌中选择3张
- 🤖 **AI智能解读**：集成多种大语言模型API（OpenAI、Claude、通义千问、智谱清言）
- 📱 **响应式设计**：适配桌面和移动设备
- 🐳 **容器化部署**：支持Docker和GitHub Actions自动部署
- 🔒 **安全可靠**：健康检查、错误处理、安全扫描

## 技术栈

- **后端**：Node.js + Express.js
- **前端**：原生HTML/CSS/JavaScript
- **AI集成**：OpenAI、Claude、通义千问、智谱清言
- **容器化**：Docker + Docker Compose
- **CI/CD**：GitHub Actions

## 快速开始

### 本地运行

1. **克隆项目**
   ```bash
   git clone https://github.com/your-username/tarot4.git
   cd tarot4
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置环境变量**
   ```bash
   cp .env.example .env
   # 编辑 .env 文件，填入你的AI API密钥
   ```

4. **启动服务**
   ```bash
   npm start
   ```

5. **访问应用**
   打开浏览器访问 `http://localhost:8888`

### Docker运行

1. **使用Docker Compose**
   ```bash
   docker-compose up -d
   ```

2. **使用Docker**
   ```bash
   docker build -t tarot4 .
   docker run -d -p 8888:8888 --env-file .env tarot4
   ```

## 环境配置

创建 `.env` 文件并配置以下变量：

```env
# 服务器配置
PORT=8888
NODE_ENV=production

# AI服务配置（至少配置一个）
OPENAI_API_KEY=your_openai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
QWEN_API_KEY=your_qwen_api_key
ZHIPU_API_KEY=your_zhipu_api_key

# AI提供商选择
AI_PROVIDER=openai
```

## API接口

### 获取所有塔罗牌
```http
GET /api/tarot/cards
```

### 随机抽取塔罗牌
```http
GET /api/tarot/random/:count
```

### AI运势推演
```http
POST /api/tarot/interpretation
Content-Type: application/json

{
  "question": "你的问题",
  "selectedCards": [
    { "id": 0, "name": "愚者", "keywords": ["开始", "天真"] },
    { "id": 1, "name": "魔术师", "keywords": ["创造", "意志"] },
    { "id": 2, "name": "女祭司", "keywords": ["直觉", "智慧"] }
  ]
}
```

### 健康检查
```http
GET /health
```

## 项目结构

```
tarot4/
├── server.js                    # 主服务器文件
├── package.json                 # 项目依赖配置
├── Dockerfile                   # Docker镜像配置
├── docker-compose.yml           # Docker Compose配置
├── .env.example                 # 环境变量模板
├── public/                      # 静态资源
│   ├── index.html              # 主页面
│   ├── css/style.css           # 样式文件
│   └── js/app.js               # 前端交互逻辑
├── src/                         # 源代码
│   ├── data/tarotCards.json    # 塔罗牌数据
│   └── services/aiService.js   # AI服务模块
└── .github/workflows/           # GitHub Actions配置
    └── docker-publish.yml      # CI/CD工作流
```

## 部署到GitHub Container Registry

项目配置了GitHub Actions，推送到main分支时会自动构建和发布Docker镜像到GHCR：

1. 推送代码到GitHub
2. GitHub Actions自动构建Docker镜像
3. 镜像发布到 `ghcr.io/your-username/tarot4:latest`

拉取镜像：
```bash
docker pull ghcr.io/your-username/tarot4:latest
```

## 开发指南

### 启动开发模式
```bash
npm run dev
```

### 添加新的AI提供商
1. 在 `src/services/aiService.js` 中添加新的API调用方法
2. 在 `.env.example` 中添加相应的环境变量
3. 更新AI提供商选择逻辑

### 自定义塔罗牌数据
编辑 `src/data/tarotCards.json` 文件来修改塔罗牌信息。

## 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

本项目采用 ISC 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 免责声明

本服务仅供娱乐参考，塔罗牌解读不应作为重要决策的唯一依据。请理性对待占卜结果。

## 支持

如有问题或建议，请：
- 提交 [Issue](https://github.com/your-username/tarot4/issues)
- 发送邮件至 your-email@example.com

---

⭐ 如果这个项目对你有帮助，请给它一个星标！