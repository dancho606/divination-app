import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { generateYao, getHexagram } from '../utils/yijing/calculator'
import { yaoNames } from '../utils/yijing/data'
import '../App.css'

function YiJingInput() {
    const navigate = useNavigate();
    const [yaos, setYaos] = useState([]); // Array of 0s and 1s, bottom to top
    const [isDivining, setIsDivining] = useState(false);
    const [result, setResult] = useState(null);

    // Ref for scroll to bottom if needed
    const listRef = useRef(null);

    const handleClick = () => {
        if (yaos.length >= 6) return;

        setIsDivining(true);

        // Simulate thinking/divining delay for ritual feel
        setTimeout(() => {
            const newYao = generateYao();
            const newYaos = [...yaos, newYao];
            setYaos(newYaos);
            setIsDivining(false);

            // Check if finished (6 yaos)
            if (newYaos.length === 6) {
                const hex = getHexagram(newYaos);
                setResult(hex);
            }
        }, 800);
    };

    const handleReset = () => {
        setYaos([]);
        setResult(null);
    };

    return (
        <div className="page-container">
            <header className="page-header">
                <button className="back-btn" onClick={() => navigate('/')}>← 返回</button>
                <h1 className="page-title">易經卜卦</h1>
            </header>

            <main className="form-container">
                {/* Divination Area */}
                <div className="bento-item yijing-card">

                    {/* Hexagram Visual Construction */}
                    <div className="hexagram-display">
                        {/* Placeholders for 6 lines, displayed top (6) to bottom (1) */}
                        <div className="yao-slot yao-6">
                            {yaos.length >= 6 ? (yaos[5] === 1 ? <div className="yang-line"></div> : <div className="yin-line"></div>) : <div className="empty-line"></div>}
                        </div>
                        <div className="yao-slot yao-5">
                            {yaos.length >= 5 ? (yaos[4] === 1 ? <div className="yang-line"></div> : <div className="yin-line"></div>) : <div className="empty-line"></div>}
                        </div>
                        <div className="yao-slot yao-4">
                            {yaos.length >= 4 ? (yaos[3] === 1 ? <div className="yang-line"></div> : <div className="yin-line"></div>) : <div className="empty-line"></div>}
                        </div>
                        <div className="yao-slot yao-3">
                            {yaos.length >= 3 ? (yaos[2] === 1 ? <div className="yang-line"></div> : <div className="yin-line"></div>) : <div className="empty-line"></div>}
                        </div>
                        <div className="yao-slot yao-2">
                            {yaos.length >= 2 ? (yaos[1] === 1 ? <div className="yang-line"></div> : <div className="yin-line"></div>) : <div className="empty-line"></div>}
                        </div>
                        <div className="yao-slot yao-1">
                            {yaos.length >= 1 ? (yaos[0] === 1 ? <div className="yang-line"></div> : <div className="yin-line"></div>) : <div className="empty-line"></div>}
                        </div>
                    </div>

                    {!result ? (
                        <div className="interaction-area">
                            <p className="instruction">
                                {yaos.length === 0 ? "請誠心默念您心中的疑問..." : `已生成 ${yaos.length} 爻，還需 ${6 - yaos.length} 次感應`}
                            </p>

                            <button
                                className={`card-btn divine-btn ${isDivining ? 'disabled' : ''}`}
                                onClick={handleClick}
                                disabled={isDivining}
                            >
                                {isDivining ? "感應中..." : (yaos.length === 0 ? "開始起卦" : "點擊感應")}
                            </button>
                        </div>
                    ) : (
                        <div className="result-area">
                            <h2 className="hex-name">{result.name}</h2>
                            <p className="hex-nature">{result.nature}</p>
                            <div className="hex-desc-box">
                                <p>{result.desc}</p>
                            </div>
                            <button className="card-btn reset-btn" onClick={handleReset}>重新卜卦</button>
                        </div>
                    )}

                </div>
            </main>
        </div>
    )
}

export default YiJingInput
