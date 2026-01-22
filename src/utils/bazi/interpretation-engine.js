/**
 * 八字命理解讀引擎
 * 分析五行強弱、身強身弱，並組合資料庫模板生成解讀
 */

import {
    dayMasterPersonality,
    wuxingPatterns,
    monthPatterns,
    strengthPatterns
} from '../../data/bazi/interpretation-database.js';

/**
 * 五行計數器
 */
const countWuXing = (pillars) => {
    const count = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };

    // 天干對應五行
    const tianGanWuXing = {
        '甲': '木', '乙': '木',
        '丙': '火', '丁': '火',
        '戊': '土', '己': '土',
        '庚': '金', '辛': '金',
        '壬': '水', '癸': '水'
    };

    // 地支對應五行（簡化版，主氣）
    const diZhiWuXing = {
        '子': '水', '亥': '水',
        '寅': '木', '卯': '木',
        '巳': '火', '午': '火',
        '申': '金', '酉': '金',
        '辰': '土', '戌': '土', '丑': '土', '未': '土'
    };

    // 計算四柱八字的五行
    pillars.forEach(pillar => {
        const gan = pillar.天干;
        const zhi = pillar.地支;

        if (tianGanWuXing[gan]) {
            count[tianGanWuXing[gan]] += 1.5; // 天干權重較高
        }
        if (diZhiWuXing[zhi]) {
            count[diZhiWuXing[zhi]] += 1;
        }
    });

    return count;
};

/**
 * 判斷身強身弱
 */
const analyzeStrength = (dayMaster, monthBranch, wuxingCount) => {
    // 簡化邏輯：月令 + 日主五行計數
    const dayMasterElement = {
        '甲': '木', '乙': '木',
        '丙': '火', '丁': '火',
        '戊': '土', '己': '土',
        '庚': '金', '辛': '金',
        '壬': '水', '癸': '水'
    }[dayMaster];

    // 月令是否得令（簡化判斷）
    const monthElement = {
        '寅': '木', '卯': '木', '辰': '土',
        '巳': '火', '午': '火', '未': '土',
        '申': '金', '酉': '金', '戌': '土',
        '亥': '水', '子': '水', '丑': '土'
    }[monthBranch];

    let strengthScore = wuxingCount[dayMasterElement] || 0;

    // 月令得令加分
    if (monthElement === dayMasterElement) {
        strengthScore += 2;
    }

    // 判斷身強身弱
    return strengthScore >= 4 ? '身強' : '身弱';
};

/**
 * 找出最旺和最弱的五行
 */
const findDominantWuXing = (count) => {
    const entries = Object.entries(count);
    entries.sort((a, b) => b[1] - a[1]);

    const strongest = entries[0][0]; // 最旺
    const weakest = entries[entries.length - 1][0]; // 最弱

    return { strongest, weakest };
};

/**
 * 生成完整解讀
 */
export const generateInterpretation = (pillars, userData = {}) => {
    // 1. 提取關鍵資訊
    const dayMaster = pillars[2].天干; // 日主
    const monthBranch = pillars[1].地支; // 月令

    // 2. 五行分析
    const wuxingCount = countWuXing(pillars);
    const { strongest, weakest } = findDominantWuXing(wuxingCount);

    // 3. 身強身弱判斷
    const strengthType = analyzeStrength(dayMaster, monthBranch, wuxingCount);

    // 4. 從資料庫取得模板
    const personalityData = dayMasterPersonality[dayMaster];
    const strengthData = strengthPatterns[strengthType];
    const monthData = monthPatterns[monthBranch];

    // 找到對應的五行模板
    const strongPattern = wuxingPatterns.find(p => p.pattern === `${strongest}旺`);
    const weakPattern = wuxingPatterns.find(p => p.pattern === `${weakest}弱`);

    // 5. 組合生成解讀
    const interpretation = {
        // 命格總評
        summary: `${userData.name ? `${userData.name}您好，` : ''}您的八字日主為${personalityData.name}，${personalityData.image}之象。${strengthData.description}

出生於${monthData.season}季${monthBranch}月，${monthData.description}。您的命局五行中${strongest}氣最旺，${weakest}氣較弱，呈現「${strongest}旺${weakest}弱」的格局。${strongPattern?.description || ''}`,

        // 性格特質
        personality: {
            title: `${personalityData.name}特質`,
            traits: personalityData.traits,
            description: personalityData.description
        },

        // 五行分析
        wuxing: {
            title: '五行分析',
            count: wuxingCount,
            strongest: {
                element: strongest,
                description: strongPattern?.description || ''
            },
            weakest: {
                element: weakest,
                description: weakPattern?.description || ''
            },
            balance: strongPattern?.balance || '',
            avoid: strongPattern?.avoid || ''
        },

        // 命格優勢
        advantages: {
            title: `${strengthType}格特質`,
            traits: strengthData.advantages,
            suggestions: strengthData.suggestions
        },

        // 事業建議
        career: {
            title: '事業發展建議',
            fields: strengthData.career,
            description: `基於您的${strengthType}格局與${personalityData.name}特質，${strengthData.career.join('、')}等領域都適合您發展。`
        },

        // 開運建議
        lucky: {
            title: '開運建議',
            colors: strongPattern?.lucky.colors || ['紅色', '黃色'],
            directions: strongPattern?.lucky.directions || ['南方', '中央'],
            numbers: strongPattern?.lucky.numbers || [2, 7, 5, 0],
            advice: `根據您的五行喜忌，建議平時多使用或佩戴${strongPattern?.lucky.colors.join('、')}等色系，朝${strongPattern?.lucky.directions.join('、')}發展較為有利。`
        },

        // 性別與完整資訊
        gender: userData.gender || '',
        strengthType,
        monthInfo: monthData
    };

    return interpretation;
};

/**
 * 格式化五行計數為百分比（用於視覺化）
 */
export const formatWuXingPercentage = (count) => {
    const total = Object.values(count).reduce((sum, val) => sum + val, 0);
    const percentage = {};

    Object.keys(count).forEach(element => {
        percentage[element] = Math.round((count[element] / total) * 100);
    });

    return percentage;
};
