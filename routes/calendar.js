/**
 * routes/calendar.js
 * /calendarのルーティング
 */
import express from "express";
import * as calendarController from "../controllers/calendar.js";

const router = express.Router();

// /calendarを表示する
router.get('/', (req, res) => {
    const date = new Date();
    const { head, body } = calendarController.getCalendar(date);
    res.render('calendar', { head, body });
});

export default router;