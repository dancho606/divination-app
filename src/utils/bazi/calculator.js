import { Solar } from 'lunar-javascript';

export const calculateBaZi = (year, month, day, hour, minute = 0) => {
    // Create Solar object from input
    const solar = Solar.fromYmdHms(year, month, day, hour, minute, 0);

    // Convert to Lunar to get Eight Characters (BaZi)
    const lunar = solar.getLunar();

    // Get GanZhi (Pillars)
    const yearGanZhi = lunar.getYearInGanZhi();
    const monthGanZhi = lunar.getMonthInGanZhi();
    const dayGanZhi = lunar.getDayInGanZhi();
    const timeGanZhi = lunar.getTimeInGanZhi();

    // Get WuXing (Five Elements) - NaYin or direct mapping?
    // Let's get the hidden stems/branches logic if possible, or basic WuXing.
    // lunar-javascript provides extensive info.

    return {
        solar: solar.toString(),
        lunar: lunar.toString(),
        pillars: {
            year: {
                ganZhi: yearGanZhi,
                gan: lunar.getYearGan(),
                zhi: lunar.getYearZhi(),
                wuXing: lunar.getYearNaYin() // Or precise element mapping
            },
            month: {
                ganZhi: monthGanZhi,
                gan: lunar.getMonthGan(),
                zhi: lunar.getMonthZhi(),
                wuXing: lunar.getMonthNaYin()
            },
            day: {
                ganZhi: dayGanZhi,
                gan: lunar.getDayGan(),
                zhi: lunar.getDayZhi(),
                wuXing: lunar.getDayNaYin()
            },
            time: {
                ganZhi: timeGanZhi,
                gan: lunar.getTimeGan(),
                zhi: lunar.getTimeZhi(),
                wuXing: lunar.getTimeNaYin()
            }
        },
        // Add pillarsData array for interpretation engine
        pillarsData: [
            { 天干: lunar.getYearGan(), 地支: lunar.getYearZhi() },
            { 天干: lunar.getMonthGan(), 地支: lunar.getMonthZhi() },
            { 天干: lunar.getDayGan(), 地支: lunar.getDayZhi() },
            { 天干: lunar.getTimeGan(), 地支: lunar.getTimeZhi() }
        ],
        jieQi: {
            prev: lunar.getPrevJieQi().getName(),
            next: lunar.getNextJieQi().getName()
        }
    };
};
