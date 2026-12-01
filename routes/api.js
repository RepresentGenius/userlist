/**
 * routes/api.js
 * /api のルーティング
 */
import express from "express";
import * as List from "../models/list.js";

const router = express.Router();

// /api
// listをjsonで出力する
router.get("/", (req, res) => {
    res.json(List.findAll);
});

export default router;