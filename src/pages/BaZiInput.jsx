import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Solar } from 'lunar-javascript'
import { calculateBaZi } from '../utils/bazi/calculator'
import { generateInterpretation, formatWuXingPercentage } from '../utils/bazi/interpretation-engine'
import '../App.css'

// 傳統時辰對照表
const SHICHEN_MAP = [
    { hour: 23, label: '子時', range: '23:00~1:00' },
    { hour: 1, label: '丑時', range: '1:00~3:00' },
    { hour: 3, label: '寅時', range: '3:00~5:00' },
    { hour: 5, label: '卯時', range: '5:00~7:00' },
    { hour: 7, label: '辰時', range: '7:00~9:00' },
    { hour: 9, label: '巳時', range: '9:00~11:00' },
    { hour: 11, label: '午時', range: '11:00~13:00' },
    { hour: 13, label: '未時', range: '13:00~15:00' },
    { hour: 15, label: '申時', range: '15:00~17:00' },
    { hour: 17, label: '酉時', range: '17:00~19:00' },
    { hour: 19, label: '戌時', range: '19:00~21:00' },
    { hour: 21, label: '亥時', range: '21:00~23:00' }
];

// 數字轉大寫國字
const numberToChinese = (num) => {
    const chars = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
    if (num <= 10) return chars[num];
    if (num < 20) return '十' + chars[num - 10];
    if (num < 30) return '二十' + (num % 10 === 0 ? '' : chars[num % 10]);
    return '三十' + (num % 10 === 0 ? '' : chars[num % 10]);
};

// 顏色名稱轉 Hex 碼（用於視覺化）
const getColorHex = (colorName) => {
    const colorMap = {
        '紅色': '#ff4444',
        '橙色': '#ff8844',
        '黃色': '#ffd700',
        '綠色': '#44ff88',
        '青色': '#44ccff',
        '藍色': '#4488ff',
        '紫色': '#aa44ff',
        '黑色': '#2a2a2a',
        '白色': '#f5f5f5',
        '金色': '#d4af37',
        '咖啡色': '#8b4513'
    };
    return colorMap[colorName] || '#888888';
};

function BaZiInput() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        gender: 'male',
        year: 2000,
        month: 1,
        day: 1,
        hour: 23 // 預設子時
    });
    const [result, setResult] = useState(null);

    // 即時計算農曆資訊
    const lunarInfo = useMemo(() => {
        try {
            const solar = Solar.fromYmdHms(
                parseInt(formData.year),
                parseInt(formData.month),
                parseInt(formData.day),
                parseInt(formData.hour), 0, 0
            );
            const lunar = solar.getLunar();

            // 取得時辰資訊
            const shichen = SHICHEN_MAP.find(s => s.hour === parseInt(formData.hour));

            // 轉換日期為大寫國字
            const yearChinese = lunar.getYearInChinese(); // 已經是國字
            const monthChinese = lunar.getMonthInChinese(); // 已經是國字
            const dayChinese = lunar.getDayInChinese(); // 已經是國字

            return {
                display: `${yearChinese}年${monthChinese}月${dayChinese}`,
                yearGanZhi: lunar.getYearInGanZhi(),
                monthGanZhi: lunar.getMonthInGanZhi(),
                shichen: shichen ? shichen.label : '未知',
                gender: formData.gender === 'male' ? '乾命（男）' : '坤命（女）'
            };
        } catch (error) {
            return {
                display: '請輸入有效日期',
                yearGanZhi: '',
                monthGanZhi: '',
                shichen: '',
                gender: formData.gender === 'male' ? '乾命（男）' : '坤命（女）'
            };
        }
    }, [formData.year, formData.month, formData.day, formData.hour, formData.gender]);

    const handleSubmit = (e) => {
        e.preventDefault();

        // 1. 計算四柱八字
        const bazi = calculateBaZi(
            parseInt(formData.year),
            parseInt(formData.month),
            parseInt(formData.day),
            parseInt(formData.hour)
        );

        // 2. 生成命理解讀
        const interpretation = generateInterpretation(bazi.pillarsData, {
            name: formData.name,
            gender: formData.gender
        });

        // 3. 格式化五行百分比（用於視覺化）
        const wuxingPercentage = formatWuXingPercentage(interpretation.wuxing.count);

        setResult({
            ...bazi,
            name: formData.name,
            gender: formData.gender,
            interpretation,
            wuxingPercentage
        });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="page-container">
            <header className="page-header">
                <button className="back-btn" onClick={() => navigate('/')}>← 返回</button>
                <h1 className="page-title">八字排盤</h1>
            </header>

            <main className="form-container">
                {!result ? (
                    <div className="bento-item form-card input-mode">
                        <form className="bazi-form" onSubmit={handleSubmit}>
                            <h2 className="form-title">輸入生辰資料</h2>

                            {/* 姓名輸入 */}
                            <div className="form-group">
                                <label>姓名</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="glass-input"
                                    placeholder="請輸入姓名（選填）"
                                />
                            </div>

                            {/* 性別選擇 */}
                            <div className="form-group">
                                <label>性別</label>
                                <div className="gender-buttons">
                                    <button
                                        type="button"
                                        className={`gender-btn ${formData.gender === 'male' ? 'active' : ''}`}
                                        onClick={() => setFormData({ ...formData, gender: 'male' })}
                                    >
                                        乾命（男）
                                    </button>
                                    <button
                                        type="button"
                                        className={`gender-btn ${formData.gender === 'female' ? 'active' : ''}`}
                                        onClick={() => setFormData({ ...formData, gender: 'female' })}
                                    >
                                        坤命（女）
                                    </button>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>出生年份 (國曆)</label>
                                <input
                                    type="number"
                                    name="year"
                                    value={formData.year}
                                    onChange={handleChange}
                                    className="glass-input"
                                    min="1900"
                                    max="2100"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>月份</label>
                                    <select name="month" value={formData.month} onChange={handleChange} className="glass-input">
                                        {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                                            <option key={m} value={m}>{m}月</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>日期</label>
                                    <select name="day" value={formData.day} onChange={handleChange} className="glass-input">
                                        {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
                                            <option key={d} value={d}>{d}日</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>出生時辰</label>
                                <select name="hour" value={formData.hour} onChange={handleChange} className="glass-input">
                                    {SHICHEN_MAP.map(shichen => (
                                        <option key={shichen.hour} value={shichen.hour}>
                                            {shichen.range} ({shichen.label})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* 農曆資訊即時顯示 - 移到時辰之後 */}
                            <div className="lunar-info-box">
                                <div className="lunar-label">對應農曆</div>
                                <div className="lunar-value">{lunarInfo.display}</div>
                                {lunarInfo.yearGanZhi && (
                                    <div className="lunar-ganzhi">
                                        {lunarInfo.yearGanZhi}年 {lunarInfo.monthGanZhi}月 · {lunarInfo.shichen}
                                    </div>
                                )}
                                <div className="lunar-gender">{lunarInfo.gender}</div>
                            </div>

                            <button type="submit" className="card-btn submit-btn">
                                開始排盤 <span className="arrow">→</span>
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="interpretation-section">
                        {/* 四柱排盤 */}
                        <div className="bento-item result-card">
                            <h2 className="result-title">
                                {result.name ? `${result.name} 的八字命盤` : '您的八字命盤'}
                            </h2>
                            <div className="pillars-grid">
                                <div className="pillar">
                                    <div className="pillar-label">年柱</div>
                                    <div className="pillar-ganzhi">{result.pillars.year.ganZhi}</div>
                                    <div className="pillar-nayin">{result.pillars.year.wuXing}</div>
                                </div>
                                <div className="pillar">
                                    <div className="pillar-label">月柱</div>
                                    <div className="pillar-ganzhi">{result.pillars.month.ganZhi}</div>
                                    <div className="pillar-nayin">{result.pillars.month.wuXing}</div>
                                </div>
                                <div className="pillar">
                                    <div className="pillar-label">日柱</div>
                                    <div className="pillar-ganzhi">{result.pillars.day.ganZhi}</div>
                                    <div className="pillar-nayin">{result.pillars.day.wuXing}</div>
                                </div>
                                <div className="pillar">
                                    <div className="pillar-label">時柱</div>
                                    <div className="pillar-ganzhi">{result.pillars.time.ganZhi}</div>
                                    <div className="pillar-nayin">{result.pillars.time.wuXing}</div>
                                </div>
                            </div>

                            <div className="result-info">
                                <p>命格: {result.gender === 'male' ? '乾命（男）' : '坤命（女）'} · {result.interpretation.strengthType}</p>
                                <p>農曆: {result.lunar}</p>
                                <p>節氣: {result.jieQi.prev} / {result.jieQi.next}</p>
                            </div>
                        </div>

                        {/* 命格總評 */}
                        <div className="bento-item interp-card summary-card">
                            <h3 className="card-title">命格總評</h3>
                            <p className="interpretation-text">{result.interpretation.summary}</p>
                        </div>

                        {/* 五行分析 */}
                        <div className="bento-item interp-card wuxing-card">
                            <h3 className="card-title">五行分析</h3>
                            <div className="wuxing-bars">
                                {Object.entries(result.wuxingPercentage).map(([element, percentage]) => (
                                    <div key={element} className="wuxing-bar-container">
                                        <span className="wuxing-label">{element}</span>
                                        <div className="wuxing-bar-bg">
                                            <div
                                                className={`wuxing-bar wuxing-${element}`}
                                                style={{ width: `${percentage}%` }}
                                            ></div>
                                        </div>
                                        <span className="wuxing-percentage">{percentage}%</span>
                                    </div>
                                ))}
                            </div>
                            <div className="wuxing-advice">
                                <p><strong>五行調和建議：</strong>{result.interpretation.wuxing.balance}</p>
                                <p><strong>忌：</strong>{result.interpretation.wuxing.avoid}</p>
                            </div>
                        </div>

                        {/* 性格特質 */}
                        <div className="bento-item interp-card personality-card">
                            <h3 className="card-title">{result.interpretation.personality.title}</h3>
                            <ul className="traits-list">
                                {result.interpretation.personality.traits.map((trait, idx) => (
                                    <li key={idx}>{trait}</li>
                                ))}
                            </ul>
                            <p className="interpretation-text">{result.interpretation.personality.description}</p>
                        </div>

                        {/* 命格優勢 */}
                        <div className="bento-item interp-card advantages-card">
                            <h3 className="card-title">{result.interpretation.advantages.title}</h3>
                            <div className="advantages-grid">
                                <div className="advantages-section">
                                    <h4>天賦優勢</h4>
                                    <ul>
                                        {result.interpretation.advantages.traits.map((trait, idx) => (
                                            <li key={idx}>{trait}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="advantages-section">
                                    <h4>發展建議</h4>
                                    <ul>
                                        {result.interpretation.advantages.suggestions.map((suggestion, idx) => (
                                            <li key={idx}>{suggestion}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* 事業建議 */}
                        <div className="bento-item interp-card career-card">
                            <h3 className="card-title">{result.interpretation.career.title}</h3>
                            <div className="career-fields">
                                {result.interpretation.career.fields.map((field, idx) => (
                                    <span key={idx} className="career-tag">{field}</span>
                                ))}
                            </div>
                            <p className="interpretation-text">{result.interpretation.career.description}</p>
                        </div>

                        {/* 開運建議 */}
                        <div className="bento-item interp-card lucky-card">
                            <h3 className="card-title">{result.interpretation.lucky.title}</h3>

                            <div className="lucky-section">
                                <label>幸運顏色</label>
                                <div className="lucky-colors">
                                    {result.interpretation.lucky.colors.map((color, idx) => (
                                        <div key={idx} className="color-item">
                                            <div className="color-dot" style={{ backgroundColor: getColorHex(color) }}></div>
                                            <span>{color}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="lucky-section">
                                <label>吉利方位</label>
                                <div className="lucky-items">
                                    {result.interpretation.lucky.directions.map((dir, idx) => (
                                        <span key={idx} className="lucky-tag">{dir}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="lucky-section">
                                <label>幸運數字</label>
                                <div className="lucky-numbers">
                                    {result.interpretation.lucky.numbers.map((num, idx) => (
                                        <span key={idx} className="lucky-number">{num}</span>
                                    ))}
                                </div>
                            </div>

                            <p className="lucky-advice">{result.interpretation.lucky.advice}</p>
                        </div>

                        {/* 重新排盤按鈕 */}
                        <button className="card-btn reset-btn" onClick={() => setResult(null)}>
                            重新排盤
                        </button>
                    </div>
                )}
            </main>
        </div>
    )
}

export default BaZiInput
