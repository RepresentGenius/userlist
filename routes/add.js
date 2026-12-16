/**
 * routes/users.js
 * /users のルーティング
 */
import express from "express";
//import * as User from "../models/user.js";
import db from "../models/index.js"

const router =  express.Router();
const { User } = db;

// /add
// userlistにレコードを1件追加する
router.get("/", async (req, res)  => {
    res.render('add');
});

router.post("/", async (req, res) => {
    const users = await User.create({
        username: req.body.username,
        password: req.body.password,
    });
    res.redirect('/users');
});

// /users:id
// userlist内の指定したIDのレコードを表示する
router.get("/:userid" , async (req, res) => {
    const user = await User.findByPk(req.params.userid);
    if(!user) {
        res.status(404).render("not-found", {message: "ユーザーが見つかりません"});
        return;
    }
    res.render('user', {user});
});

export default router;