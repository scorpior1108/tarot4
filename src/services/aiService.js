const axios = require('axios');

class AIService {
    constructor() {
        this.provider = process.env.AI_PROVIDER || 'siliconflow';
        this.apiKeys = {
            siliconflow: process.env.SILICONFLOW_API_KEY || 'sk-bihsnqzihpevbdmgydfonjozwleivimfflbhqktximktsbpt',
            openai: process.env.OPENAI_API_KEY,
            claude: process.env.ANTHROPIC_API_KEY,
            qwen: process.env.QWEN_API_KEY,
            zhipu: process.env.ZHIPU_API_KEY
        };
        this.apiUrls = {
            siliconflow: process.env.SILICONFLOW_API_URL || 'https://api.siliconflow.cn/v1/chat/completions',
            openai: process.env.OPENAI_API_URL || 'https://api.openai.com/v1/chat/completions',
            claude: process.env.ANTHROPIC_API_URL || 'https://api.anthropic.com/v1/messages',
            qwen: process.env.QWEN_API_URL || 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation',
            zhipu: process.env.ZHIPU_API_URL || 'https://open.bigmodel.cn/api/paas/v4/chat/completions'
        };
        this.timeout = 120000; // 120秒超时
    }

    async getInterpretation(question, selectedCards) {
        try {
            const prompt = this.buildPrompt(question, selectedCards);
            
            switch (this.provider) {
                case 'siliconflow':
                    return await this.callSiliconFlow(prompt);
                case 'openai':
                    return await this.callOpenAI(prompt);
                case 'claude':
                    return await this.callClaude(prompt);
                case 'qwen':
                    return await this.callQwen(prompt);
                case 'zhipu':
                    return await this.callZhipu(prompt);
                default:
                    throw new Error(`不支持的AI提供商: ${this.provider}`);
            }
        } catch (error) {
            console.error('AI服务调用失败:', error);
            throw new Error('AI服务暂时不可用，请稍后重试');
        }
    }

    buildPrompt(question, selectedCards) {
        const cardsInfo = selectedCards.map((card, index) => {
            return `${index + 1}. ${card.name}（${card.nameEn}）- ${card.keywords.join('、')}`;
        }).join('\n');

        return `你是一位经验丰富的塔罗牌占卜师，请根据用户的问题和选择的三张塔罗牌，提供深入、准确且富有洞察力的运势解读。

用户问题：${question}

选择的塔罗牌：
${cardsInfo}

请从以下几个角度进行解读：
1. 三张牌的整体含义和它们之间的关系
2. 针对用户问题的具体指导
3. 过去、现在、未来的时间线分析（如果适用）
4. 建议和注意事项

请用温暖、专业且富有同理心的语调回答，避免过于绝对的预测，强调塔罗牌是提供指导而非决定命运的工具。回答请用中文，字数控制在300-500字之间。`;
    }

    async callSiliconFlow(prompt) {
        if (!this.apiKeys.siliconflow) {
            throw new Error('SiliconFlow API密钥未配置');
        }

        const response = await axios.post(
            this.apiUrls.siliconflow,
            {
                model: 'Qwen/Qwen3-8B',
                messages: [
                    {
                        role: 'system',
                        content: '你是一位专业的塔罗牌占卜师，擅长解读塔罗牌的含义并提供人生指导。'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: 800,
                temperature: 1.2
            },
            {
                timeout: this.timeout,
                headers: {
                    'Authorization': `Bearer ${this.apiKeys.siliconflow}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        return response.data.choices[0].message.content;
    }

    async callOpenAI(prompt) {
        if (!this.apiKeys.openai) {
            throw new Error('OpenAI API密钥未配置');
        }

        const response = await axios.post(
            this.apiUrls.openai,
            {
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: '你是一位专业的塔罗牌占卜师，擅长解读塔罗牌的含义并提供人生指导。'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: 800,
                temperature: 1.2
            },
            {
                timeout: this.timeout,
                headers: {
                    'Authorization': `Bearer ${this.apiKeys.openai}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        return response.data.choices[0].message.content;
    }

    async callClaude(prompt) {
        if (!this.apiKeys.claude) {
            throw new Error('Claude API密钥未配置');
        }

        const response = await axios.post(
            this.apiUrls.claude,
            {
                model: 'claude-3-sonnet-20240229',
                max_tokens: 800,
                temperature: 1.2,
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ]
            },
            {
                timeout: this.timeout,
                headers: {
                    'x-api-key': this.apiKeys.claude,
                    'anthropic-version': '2023-06-01',
                    'Content-Type': 'application/json'
                }
            }
        );

        return response.data.content[0].text;
    }

    async callQwen(prompt) {
        if (!this.apiKeys.qwen) {
            throw new Error('通义千问API密钥未配置');
        }

        const response = await axios.post(
            this.apiUrls.qwen,
            {
                model: 'qwen-turbo',
                input: {
                    messages: [
                        {
                            role: 'system',
                            content: '你是一位专业的塔罗牌占卜师，擅长解读塔罗牌的含义并提供人生指导。'
                        },
                        {
                            role: 'user',
                            content: prompt
                        }
                    ]
                },
                parameters: {
                    max_tokens: 800,
                    temperature: 1.2
                }
            },
            {
                timeout: this.timeout,
                headers: {
                    'Authorization': `Bearer ${this.apiKeys.qwen}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        return response.data.output.text;
    }

    async callZhipu(prompt) {
        if (!this.apiKeys.zhipu) {
            throw new Error('智谱清言API密钥未配置');
        }

        const response = await axios.post(
            this.apiUrls.zhipu,
            {
                model: 'glm-4',
                messages: [
                    {
                        role: 'system',
                        content: '你是一位专业的塔罗牌占卜师，擅长解读塔罗牌的含义并提供人生指导。'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: 800,
                temperature: 1.2
            },
            {
                timeout: this.timeout,
                headers: {
                    'Authorization': `Bearer ${this.apiKeys.zhipu}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        return response.data.choices[0].message.content;
    }

    // 健康检查方法
    async healthCheck() {
        try {
            const testPrompt = '请简单回复"服务正常"';
            await this.getInterpretation(testPrompt, [
                { id: 0, name: '愚者', keywords: ['开始', '天真'] },
                { id: 1, name: '魔术师', keywords: ['创造', '意志'] },
                { id: 2, name: '女祭司', keywords: ['直觉', '智慧'] }
            ]);
            return { status: 'healthy', provider: this.provider };
        } catch (error) {
            return { status: 'unhealthy', provider: this.provider, error: error.message };
        }
    }

    // 获取支持的AI提供商列表
    getSupportedProviders() {
        return Object.keys(this.apiKeys).filter(key => this.apiKeys[key]);
    }
}

module.exports = new AIService();