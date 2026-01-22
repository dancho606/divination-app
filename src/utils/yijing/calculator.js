import { hexagramsData } from './data';

/**
 * 模擬「六次感應」生成一卦
 * 每次生成一個爻 (0 或 1)
 * 0: 陰 (-- --)
 * 1: 陽 (-----)
 */
export const generateYao = () => {
    // 模擬金錢卦概率：
    // 3 背 (老陽) -> 變陰
    // 3 字 (老陰) -> 變陽
    // 2 背 1 字 (少陰) -> 不變
    // 1 背 2 字 (少陽) -> 不變
    // 這裡簡化為 50/50 機率生成陰陽，暫不處理變爻（老陰老陽）
    // 如果需要變爻，可以擴展邏輯
    return Math.random() > 0.5 ? 1 : 0;
};

/**
 * 根據 6 個爻的陣列查找卦象
 * yaos: [1, 0, 1, ...] (從初爻到上爻)
 */
export const getHexagram = (yaos) => {
    const key = yaos.join('');
    return hexagramsData[key] || { name: '未知', nature: '未知', desc: '卦象解讀錯誤' };
};

/**
 * 時間起卦法 (年月日時 % 8)
 * 這裡作為備用可以直接生成的邏輯
 */
export const timeDivination = () => {
    // 實作略，目前聚焦在互動起卦
    return null;
}
