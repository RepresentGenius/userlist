/**
 * routes/list.js
 * /list のルーティング
 */
import express from "express";
import * as List from "../models/list.js";

const router =  express.Router();

// /list
// userlist内のすべてのレコードを表示する
router.get("/", (req, res) => {
    res.render('list', List.findAll);
});

// /list:id
// userlist内の指定したIDのレコードを表示する
router.get("/:id" , (req, res) => {
    res.render('list', List.findById(req.params.id));
});

export default router;