# 使用官方Node.js运行时作为基础镜像
FROM node:18-alpine

# 设置工作目录
WORKDIR /app

# 安装系统依赖（如果需要）
RUN apk add --no-cache \
    ca-certificates \
    && update-ca-certificates

# 复制package.json和package-lock.json
COPY package*.json ./

# 安装项目依赖
# 使用npm ci确保依赖版本一致性
# --only=production只安装生产依赖
# --silent减少输出
RUN npm ci --only=production --silent && \
    npm cache clean --force

# 复制环境变量文件（如果存在）
COPY .env* ./

# 复制项目源代码
COPY --chown=node:node . .

# 创建非root用户（使用node用户而不是创建新用户）
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# 更改文件所有权
RUN chown -R nodejs:nodejs /app
USER nodejs

# 暴露端口
EXPOSE 8888

# 设置环境变量
ENV NODE_ENV=production
ENV PORT=8888

# 健康检查
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD node -e "require('http').get('http://localhost:8888/health', (res) => { process.exit(res.statusCode === 200 ? 0 : 1) })"

# 启动应用
CMD ["node", "server.js"]