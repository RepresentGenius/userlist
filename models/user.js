/**
 * models/user.js
 * userのモデル
 */
//const userExample = [{"id":"taro", "password":"abc"},{"id":"hanako", "password":"efg"}];
import { pool } from "../db/pool.js"

export const findAll = async () => {
    const query = 'SELECT * FROM users ORDER BY id';
    const {rows} = await pool.query(query);
    return rows;
};

export const findById = async (id) => {
    const query = `SELECT * FROM users WHERE id = $1`;
    const values = [id];
    const {rows} = await pool.query(query, values);
    return rows[0];
};