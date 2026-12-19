import * as calendarService from "../services/calendar.js";

export const setYear = () => {
    const year = calendarService.setYear();
    return year;
};
export const setMonth = () => {
    const month = calendarService.setMonth();
    return month;
};
export const getCalendarTable = (year, month) => {
    const {head, body} = calendarService.getCalendarTable(year, month);
    return {head, body};
};