require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs').promises;

const app = express();
const PORT = process.env.PORT || 8888;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 导入AI服务
const aiService = require('./src/services/aiService');

// 路由
// 主页路由
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 获取所有塔罗牌
app.get('/api/tarot/cards', async (req, res) => {
  try {
    const tarotData = await fs.readFile(path.join(__dirname, 'src/data/tarotCards.json'), 'utf8');
    const cards = JSON.parse(tarotData);
    res.json(cards);
  } catch (error) {
    console.error('读取塔罗牌数据失败:', error);
    res.status(500).json({ error: '无法读取塔罗牌数据' });
  }
});

// 随机抽取指定数量的塔罗牌
app.get('/api/tarot/random/:count', async (req, res) => {
  try {
    const count = parseInt(req.params.count) || 3;
    const tarotData = await fs.readFile(path.join(__dirname, 'src/data/tarotCards.json'), 'utf8');
    const cards = JSON.parse(tarotData);
    
    // 随机抽取指定数量的卡牌
    const shuffled = [...cards].sort(() => 0.5 - Math.random());
    const selectedCards = shuffled.slice(0, count);
    
    res.json(selectedCards);
  } catch (error) {
    console.error('随机抽取塔罗牌失败:', error);
    res.status(500).json({ error: '无法随机抽取塔罗牌' });
  }
});

// AI运势推演
app.post('/api/tarot/interpretation', async (req, res) => {
  try {
    const { question, selectedCards } = req.body;
    
    if (!question || !selectedCards || selectedCards.length !== 3) {
      return res.status(400).json({ 
        error: '请提供问题并选择3张塔罗牌' 
      });
    }
    
    const interpretation = await aiService.getInterpretation(question, selectedCards);
    res.json({ interpretation });
  } catch (error) {
    console.error('AI推演失败:', error);
    res.status(500).json({ error: 'AI推演服务暂时不可用' });
  }
});

// 健康检查
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);
  res.status(500).json({ error: '服务器内部错误' });
});

// 404处理
app.use((req, res) => {
  res.status(404).json({ error: '页面未找到' });
});

// 启动服务器
app.listen(PORT, '0.0.0.0', () => {
  console.log(`塔罗牌运势推演服务已启动`);
  console.log(`服务地址: http://localhost:${PORT}`);
  console.log(`环境: ${process.env.NODE_ENV || 'development'}`);
});