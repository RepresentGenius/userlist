/**
 * services/calendar.js
 * /calendarのビジネスロジック
 */

export const getWeekDays = () => {
    return ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
};
export const setYear = () => {
    const year = new Date().getFullYear();
    return year;
};
export const setMonth = () => {
    const month = new Date().getMonth();
    return month;
};
export const getFirstDay = (year, month) => {
    const nYear = Number(year);
    const nMonth = Number(month);
    const date = new Date(nYear, nMonth, 1);
    return date;
};
export const getLastDay = (year, month) => {
    const nYear = Number(year);
    const nMonth = Number(month) + 1;
    const date = new Date(nYear, nMonth, 0);
    return date;
};
export const getCalendarDays = (year = setYear(), month = setMonth()) => {
    const first = getFirstDay(year, month);
    const last = getLastDay(year, month);
    const days = [];
    for(let i = 0; i < 42; i++) {
        if(i < first.getDay() || i > first.getDay() - 1 + last.getDate()) {
            days.push("");
        } else {
            days.push(i-first.getDay()+1);
        }
    }
    return days;
};
export const getCalendarTable = (year, month) => {
    const head = getWeekDays();
    const body = getCalendarDays(year, month);
    return {head, body};
};