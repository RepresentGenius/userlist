/**
 * routes/pages.js
 * ルートパスのルーティング
 */
import express from "express";

const router = express.Router();

// ルートパス
// /listにリダイレクトする
router.get('/', (req, res) => {
    res.redirect('/lists');
});

export default router;