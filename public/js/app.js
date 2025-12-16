class TarotApp {
    constructor() {
        this.tarotCards = [];
        this.selectedCards = [];
        this.maxSelection = 3;
        this.init();
    }

    async init() {
        await this.loadTarotCards();
        this.bindEvents();
        this.renderCards();
    }

    async loadTarotCards() {
        try {
            const response = await fetch('/api/tarot/cards');
            this.tarotCards = await response.json();
        } catch (error) {
            console.error('加载塔罗牌数据失败:', error);
            alert('加载塔罗牌数据失败，请刷新页面重试');
        }
    }

    bindEvents() {
        // 卡牌选择事件
        document.getElementById('cardsGrid').addEventListener('click', (e) => {
            const cardElement = e.target.closest('.tarot-card');
            if (cardElement && !cardElement.classList.contains('revealed')) {
                this.selectCard(cardElement);
            }
        });

        // 推演按钮事件
        document.getElementById('interpretBtn').addEventListener('click', () => {
            this.startInterpretation();
        });

        // 重置按钮事件
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetSelection();
        });
    }

    renderCards() {
        const cardsGrid = document.getElementById('cardsGrid');
        cardsGrid.innerHTML = '';

        // 随机打乱塔罗牌顺序
        const shuffledCards = [...this.tarotCards].sort(() => Math.random() - 0.5);

        shuffledCards.forEach((card, index) => {
            const cardElement = document.createElement('div');
            cardElement.className = 'tarot-card';
            cardElement.dataset.cardId = card.id;
            cardElement.dataset.index = index;

            const cardContent = document.createElement('div');
            cardContent.className = 'tarot-card-content';
            cardContent.innerHTML = `
                <div class="tarot-card-name">${card.name}</div>
                <div class="tarot-card-number">#${card.number}</div>
            `;

            cardElement.appendChild(cardContent);
            cardsGrid.appendChild(cardElement);
        });
    }

    selectCard(cardElement) {
        const cardId = parseInt(cardElement.dataset.cardId);
        const card = this.tarotCards.find(c => c.id === cardId);

        if (!card) return;

        if (cardElement.classList.contains('selected')) {
            // 取消选择
            cardElement.classList.remove('selected');
            this.selectedCards = this.selectedCards.filter(c => c.id !== cardId);
        } else if (this.selectedCards.length < this.maxSelection) {
            // 选择卡牌
            cardElement.classList.add('selected');
            this.selectedCards.push(card);
            
            // 翻开卡牌
            setTimeout(() => {
                cardElement.classList.add('revealed');
                this.updateSelectedCount();
            }, 300);
        }

        this.updateUI();
    }

    updateUI() {
        const selectedCount = this.selectedCards.length;
        document.getElementById('selectedCount').textContent = selectedCount;
        
        const interpretBtn = document.getElementById('interpretBtn');
        interpretBtn.disabled = selectedCount !== this.maxSelection;

        if (selectedCount === this.maxSelection) {
            this.showSelectedCards();
        } else {
            this.hideSelectedCards();
        }
    }

    updateSelectedCount() {
        const selectedCount = document.querySelectorAll('.tarot-card.selected').length;
        document.getElementById('selectedCount').textContent = selectedCount;
    }

    showSelectedCards() {
        const section = document.getElementById('selectedCardsSection');
        const container = document.getElementById('selectedCards');
        
        section.style.display = 'block';
        container.innerHTML = '';

        this.selectedCards.forEach(card => {
            const cardElement = document.createElement('div');
            cardElement.className = 'selected-card';
            cardElement.innerHTML = `
                <div class="selected-card-name">${card.name}</div>
                <div class="selected-card-meaning">${card.keywords.join(' • ')}</div>
            `;
            container.appendChild(cardElement);
        });
    }

    hideSelectedCards() {
        document.getElementById('selectedCardsSection').style.display = 'none';
    }

    async startInterpretation() {
        const question = document.getElementById('question').value.trim();
        
        if (!question) {
            alert('请输入您的问题');
            return;
        }

        if (this.selectedCards.length !== this.maxSelection) {
            alert(`请选择${this.maxSelection}张塔罗牌`);
            return;
        }

        this.showLoading();
        
        try {
            const response = await fetch('/api/tarot/interpretation', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    question: question,
                    selectedCards: this.selectedCards
                })
            });

            const data = await response.json();
            
            if (response.ok) {
                this.showResult(data.interpretation);
            } else {
                throw new Error(data.error || '推演失败');
            }
        } catch (error) {
            console.error('推演失败:', error);
            alert('推演失败，请稍后重试：' + error.message);
        } finally {
            this.hideLoading();
        }
    }

    showLoading() {
        document.getElementById('loading').style.display = 'block';
        document.getElementById('interpretBtn').disabled = true;
        document.getElementById('resetBtn').disabled = true;
    }

    hideLoading() {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('interpretBtn').disabled = false;
        document.getElementById('resetBtn').disabled = false;
    }

    showResult(interpretation) {
        const resultSection = document.getElementById('resultSection');
        const resultContent = document.getElementById('resultContent');
        
        resultContent.textContent = interpretation;
        resultSection.style.display = 'block';
        
        // 滚动到结果区域
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    resetSelection() {
        // 清除选择状态
        document.querySelectorAll('.tarot-card').forEach(card => {
            card.classList.remove('selected', 'revealed');
        });

        // 重置数据
        this.selectedCards = [];

        // 隐藏结果和已选择区域
        document.getElementById('resultSection').style.display = 'none';
        this.hideSelectedCards();

        // 重新随机排布塔罗牌
        this.renderCards();

        // 更新UI
        this.updateUI();

        // 清空问题输入
        document.getElementById('question').value = '';

        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new TarotApp();
});