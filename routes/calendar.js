/**
 * routes/calendar.js
 * /calendarのルーティング
 */
import express from "express";
import * as calendarController from "../controllers/calendar.js";

const router = express.Router();

// /calendarを表示する
router.get('/', (req, res) => {
    const year = req.query.year;
    const month = req.query.month;
    const { head, body } = calendarController.getCalendarTable(year, month);
    res.render('calendar', { head, body });
});

export default router;