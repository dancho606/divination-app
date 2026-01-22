import { useNavigate } from 'react-router-dom'
import '../App.css'

function Home({ mousePos }) {
    const navigate = useNavigate();

    return (
        <>
            <main className="bento-grid">
                {/* Title Block - Full Width */}
                <div className="bento-item bento-title span-full">
                    <div className="content">
                        <h1 className="hero-title">
                            <span className="title-char glow">占</span>
                            <span className="title-char">命</span>
                        </h1>
                        <p className="hero-subtitle">Divine Your Destiny · 探索命運的奧秘</p>
                    </div>
                </div>

                {/* BaZi Block */}
                <div className="bento-item bento-card bento-bazi">
                    <div className="card-bg"></div>
                    <div className="card-content">
                        <div className="icon-wrapper">
                            {/* Custom SVG - Anthropic Style */}
                            <svg width="64" height="64" viewBox="0 0 72 72" fill="none">
                                <circle cx="36" cy="36" r="32" stroke="currentColor" strokeWidth="2" />
                                <path d="M36 4 L36 68 M4 36 L68 36" stroke="currentColor" strokeWidth="2" />
                                <circle cx="36" cy="36" r="10" fill="currentColor" />
                            </svg>
                        </div>
                        <h2 className="card-title">八字命盤</h2>
                        <p className="card-label">Four Pillars of Destiny</p>
                        <p className="card-text">
                            根據生辰推算天干地支，五行生剋。<br />
                            解讀先天格局與後天運勢。
                        </p>
                        <button className="card-btn" onClick={() => navigate('/bazi')}>
                            開始排盤 <span className="arrow">→</span>
                        </button>
                    </div>
                </div>

                {/* YiJing Block */}
                <div className="bento-item bento-card bento-yijing">
                    <div className="card-bg"></div>
                    <div className="card-content">
                        <div className="icon-wrapper">
                            {/* Custom Hexagram - Anthropic Detail */}
                            <svg width="64" height="64" viewBox="0 0 72 72" fill="none">
                                <g transform="translate(12, 12)">
                                    <rect x="0" y="0" width="48" height="5" rx="2.5" fill="currentColor" />
                                    <rect x="0" y="10" width="48" height="5" rx="2.5" fill="currentColor" />
                                    <rect x="0" y="20" width="20" height="5" rx="2.5" fill="currentColor" />
                                    <rect x="28" y="20" width="20" height="5" rx="2.5" fill="currentColor" />
                                    <rect x="0" y="30" width="48" height="5" rx="2.5" fill="currentColor" />
                                    <rect x="0" y="40" width="20" height="5" rx="2.5" fill="currentColor" />
                                    <rect x="28" y="40" width="20" height="5" rx="2.5" fill="currentColor" />
                                </g>
                            </svg>
                        </div>
                        <h2 className="card-title">易經卜卦</h2>
                        <p className="card-label">I Ching Divination</p>
                        <p className="card-text">
                            誠心感應起卦，洞察陰陽變化。<br />
                            解析六十四卦象之吉凶悔吝。
                        </p>
                        <button className="card-btn" onClick={() => navigate('/yijing')}>
                            立即起卦 <span className="arrow">→</span>
                        </button>
                    </div>
                </div>

                {/* Info Block - Trust Elements */}
                <div className="bento-item bento-stat">
                    <div className="stat-content">
                        <div className="stat-icon">✦</div>
                        <div className="stat-value">融合智慧</div>
                        <div className="stat-label">傳統命理 × 現代科技</div>
                    </div>
                </div>

                {/* Quote Block - Atmospheric */}
                <div className="bento-item bento-quote">
                    <p className="quote">「君子居則觀其象而玩其辭，動則觀其變而玩其占。」</p>
                    <span className="author">— 《易經·繫辭》</span>
                </div>
            </main>
        </>
    )
}

export default Home
