/**
 * routes/api.js
 * /api のルーティング
 */
import express from "express";
import * as User from "../models/user.js";

const router = express.Router();

// /api
// listをjsonで出力する
router.get("/", (req, res) => {
    res.json(User.findAll);
});

export default router;