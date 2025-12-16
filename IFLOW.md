# 塔罗牌运势推演服务项目上下文

## 项目概述

这是一个基于Node.js和AI的塔罗牌运势推演网页服务，支持多种大语言模型API集成。项目提供了一个完整的塔罗牌占卜体验，用户可以选择3张塔罗牌并提出问题，系统将使用AI模型进行解读。

## 技术栈

- **后端**: Node.js + Express.js
- **前端**: 原生HTML/CSS/JavaScript
- **AI集成**: OpenAI、Claude、通义千问、智谱清言
- **容器化**: Docker + Docker Compose
- **CI/CD**: GitHub Actions

## 项目结构

```
tarot4/
├── server.js                    # 主服务器文件，Express应用入口
├── package.json                 # 项目依赖和脚本配置
├── Dockerfile                   # Docker镜像构建配置
├── docker-compose.yml           # Docker Compose编排配置
├── .env.example                 # 环境变量模板
├── public/                      # 静态资源目录
│   ├── index.html              # 主页面HTML
│   ├── css/style.css           # 样式文件
│   └── js/app.js               # 前端交互逻辑
├── src/                         # 源代码目录
│   ├── data/tarotCards.json    # 塔罗牌数据（22张大阿卡纳牌）
│   └── services/aiService.js   # AI服务模块，集成多种AI API
└── .github/workflows/           # GitHub Actions配置
    └── docker-publish.yml      # CI/CD工作流
```

## 构建和运行

### 本地开发

```bash
# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件，填入AI API密钥

# 开发模式运行（需要安装nodemon）
npm run dev

# 生产模式运行
npm start
```

### Docker部署

```bash
# 使用Docker Compose
docker-compose up -d

# 或直接使用Docker
docker build -t tarot4 .
docker run -d -p 8888:8888 --env-file .env tarot4
```

### 服务访问

- 主页: http://localhost:8888
- API接口: http://localhost:8888/api/*
- 健康检查: http://localhost:8888/health

## 环境配置

项目需要配置以下环境变量（复制.env.example到.env）：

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

### 主要端点

1. **获取所有塔罗牌**
   - GET `/api/tarot/cards`
   - 返回完整的22张塔罗牌数据

2. **随机抽取塔罗牌**
   - GET `/api/tarot/random/:count`
   - 随机返回指定数量的塔罗牌

3. **AI运势推演**
   - POST `/api/tarot/interpretation`
   - 接收用户问题和选择的3张牌，返回AI解读

4. **健康检查**
   - GET `/health`
   - 返回服务状态信息

## AI服务集成

`src/services/aiService.js` 模块支持以下AI提供商：

- **OpenAI**: GPT-3.5-turbo模型
- **Claude**: Claude-3-sonnet-20240229模型
- **通义千问**: qwen-turbo模型
- **智谱清言**: glm-4模型

AI服务会根据用户的问题和选择的塔罗牌生成专业的占卜解读，包括：
1. 三张牌的整体含义和关系
2. 针对用户问题的具体指导
3. 过去、现在、未来的时间线分析
4. 建议和注意事项

## 塔罗牌数据

`src/data/tarotCards.json` 包含22张大阿卡纳牌的完整数据，每张牌包含：
- 基本信息（id、名称、英文名、编号、花色）
- 关键词
- 正位含义
- 逆位含义

## 开发约定

### 代码风格
- 使用ES5语法（项目未配置Babel转译）
- 服务器端使用CommonJS模块系统
- 前端使用原生JavaScript（无框架依赖）

### 错误处理
- 统一使用try-catch处理异步错误
- API返回标准化的错误响应格式
- 服务器错误记录到控制台

### 安全考虑
- 使用dotenv管理环境变量
- API密钥不提交到版本控制
- 启用CORS支持跨域请求

## 部署说明

项目已配置GitHub Actions自动部署到GitHub Container Registry：

1. 推送代码到main分支触发构建
2. 自动构建Docker镜像并发布到GHCR
3. 镜像地址：`ghcr.io/your-username/tarot4:latest`

## 扩展指南

### 添加新的AI提供商

1. 在`src/services/aiService.js`中添加新的API调用方法
2. 在`.env.example`中添加相应的环境变量
3. 更新AI提供商选择逻辑

### 自定义塔罗牌数据

编辑`src/data/tarotCards.json`文件来修改塔罗牌信息，保持现有数据结构。

### 添加新功能

- 前端交互逻辑在`public/js/app.js`中
- 新API路由在`server.js`中添加
- 服务层逻辑可新建模块在`src/services/`目录下

## 注意事项

- 项目目前没有单元测试（package.json中test脚本为占位符）
- 前端使用原生JavaScript，无现代构建工具
- AI服务需要有效的API密钥才能正常工作
- 建议在生产环境中使用HTTPS和适当的安全措施