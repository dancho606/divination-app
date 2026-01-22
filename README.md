# 占卜 APP - 八字命理與易經卜卦

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

專業的八字命理排盤與易經卦象解讀平台，採用本地資料庫技術，完全離線運作，保護用戶隱私。

## ✨ 特色功能

- **八字排盤**: 精準計算四柱八字，提供專業命理解讀
- **易經卜卦**: 互動式六爻起卦，展示六十四卦象解讀
- **本地運算**: 100% 本地資料庫，無 API 費用，完全離線可用
- **專業解讀**: 60+ 條命理文本，涵蓋性格、事業、開運建議
- **精美 UI**: Glassmorphism 設計風格，響應式佈局

## 🚀 技術棧

- **前端框架**: Vite + React
- **路由管理**: React Router v6
- **命理計算**: lunar-javascript
- **樣式設計**: Vanilla CSS (Glassmorphism)
- **解讀引擎**: 自製分層模板系統

## 📦 安裝與運行

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 構建生產版本
npm run build
```

## 🎯 系統架構

```
src/
├── pages/           # 頁面組件
│   ├── Home.jsx           # 首頁
│   ├── BaZiInput.jsx      # 八字輸入與解讀
│   └── YiJingInput.jsx    # 易經起卦
├── utils/           # 工具函數
│   ├── bazi/
│   │   ├── calculator.js        # 八字計算
│   │   └── interpretation-engine.js  # 解讀引擎
│   └── yijing/
│       ├── calculator.js        # 易經計算
│       └── data.js             # 六十四卦資料
└── data/            # 資料庫
    └── bazi/
        └── interpretation-database.js  # 命理解讀模板
```

## 🌟 核心亮點

### 本地資料庫解讀系統
- 10 個日主性格模板（甲乙丙丁戊己庚辛壬癸）
- 10 個五行強弱分析模板
- 智能組合引擎，生成個性化解讀
- 完全離線運作，零 API 費用

### 視覺化設計
- 五行比例長條圖（木火土金水專屬顏色）
- 開運顏色圓點展示
- 幸運數字視覺化
- Glassmorphism 玻璃擬態風格

## 📱 功能截圖

*[可在此添加截圖]*

## 🚀 部署

推薦使用 Vercel 或 Netlify 進行部署：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/你的用戶名/divination-app)

## 📄 授權

本專案採用 [MIT License](LICENSE) 授權。

## 🙏 致謝

- [lunar-javascript](https://github.com/6tail/lunar-javascript) - 農曆與八字計算
- [Vite](https://vitejs.dev/) - 構建工具
- [React](https://react.dev/) - UI 框架

## 📧 聯繫

如有問題或建議，歡迎聯繫。

---

⭐ 如果這個專案對你有幫助，請給個星星！
