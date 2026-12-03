/**
 * routes/pages.js
 * ルートパスのルーティング
 */
import express from "express";

const router = express.Router();

// ルートパス
// /usersにリダイレクトする
router.get('/', (req, res) => {
    res.redirect('/users');
});

export default router;