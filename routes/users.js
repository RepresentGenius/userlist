/**
 * routes/users.js
 * /users のルーティング
 */
import express from "express";
//import * as User from "../models/user.js";
import db from "../models/index.js"

const router =  express.Router();
const { User } = db;

// /users
// userlist内のすべてのレコードを表示する
router.get("/", async (req, res) => {
    const users = await User.findAll({
        order:[["userid","ASC"]],
    });
    res.render('users', {users: users});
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