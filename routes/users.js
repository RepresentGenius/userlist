/**
 * routes/users.js
 * /users のルーティング
 */
import express from "express";
<<<<<<< HEAD
//import * as User from "../models/user.js";
import db from "../models/index.js"

const router =  express.Router();
const { User } = db;
=======
import * as User from "../models/user.js";

const router =  express.Router();
>>>>>>> 5271aabd2d37d9ad48178c668f974c8713703bee

// /users
// userlist内のすべてのレコードを表示する
router.get("/", async (req, res) => {
<<<<<<< HEAD
    const users = await User.findAll({
        order:[["userid","ASC"]],
    });
    res.render('users', {users: users});
=======
    res.render('users', {users: await User.findAll()});
>>>>>>> 5271aabd2d37d9ad48178c668f974c8713703bee
});

// /users:id
// userlist内の指定したIDのレコードを表示する
<<<<<<< HEAD
router.get("/:userid" , async (req, res) => {
    const user = await User.findByPk(req.params.userid);
=======
router.get("/:id" , async (req, res) => {
    const user = await User.findById(req.params.id);
>>>>>>> 5271aabd2d37d9ad48178c668f974c8713703bee
    if(!user) {
        res.status(404).render("not-found", {message: "ユーザーが見つかりません"});
        return;
    }
    res.render('user', {user});
});

export default router;