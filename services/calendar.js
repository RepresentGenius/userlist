/**
 * services/calendar.js
 * /calendarのビジネスロジック
 */

export const weekdays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
export const getCalendar = (date) => {
    const first = new Date(date.getFullYear(), date.getMonth(),1);
    const last = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    const days = [];
    for(let i = 0; i < first.getDay(); i++) {
        days.push("");
    }
    for(let i = 0; i < last.getDate(); i++) {
        days.push(i+1);
    }
    return days;
};