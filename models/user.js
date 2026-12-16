/**
 * models/user.js
 * userのモデル
 */

//import { pool } from "../db/pool.js"

/*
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
*/

import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // 他のモデルとの関連があればここに書く
    }
  }

  User.init(
    {
        // ※ここにテーブルのカラム定義を書く（id, createdAt, updatedAt は自動認識されます）
        userid:{
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
          allowNull: false,
        },
        username: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users", // DBのテーブル名が小文字複数形なら明記すると安全
      timestamps: false,
    }
  );

  return User;
};


