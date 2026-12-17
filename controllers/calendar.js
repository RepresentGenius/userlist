import * as calendarService from "../services/calendar.js";

export const getCalendar = (date) => {
    const head = calendarService.weekdays;
    const body = calendarService.getCalendar(date);
    return {head, body};
};