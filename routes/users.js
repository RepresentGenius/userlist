/**
 * routes/users.js
 * /users のルーティング
 */
import express from "express";
import * as User from "../models/user.js";

const router =  express.Router();

// /users
// userlist内のすべてのレコードを表示する
router.get("/", async (req, res) => {
    res.render('users', {users: await User.findAll()});
});

// /users:id
// userlist内の指定したIDのレコードを表示する
router.get("/:id" , async (req, res) => {
    const user = await User.findById(req.params.id);
    if(!user) {
        res.status(404).render("not-found", {message: "ユーザーが見つかりません"});
        return;
    }
    res.render('user', {user});
});

export default router;