import "dotenv/config";
import express from "express";
import {logger} from "./middleware/logger.js";
import {countViews} from "./middleware/stats.js";
import pagesRouter from "./routes/pages.js";
import usersRouter from "./routes/users.js";
import addRouter from "./routes/add.js";
import calendarRouter from "./routes/calendar.js";
import apiRouter from "./routes/api.js";
import db from "./models/index.js";

const app = express();
const PORT =  process.env.PORT || 3000;

// /views テンプレートエンジンにejsファイルを採用する
app.set('view engine', 'ejs');

// /middleware ミドルウェアの設定
app.use(logger);
app.use(countViews);

// /public 静的ファイルを保管する
app.use(express.static("public"));

// /router ルーティングを設定する
app.use(express.urlencoded({extended:false}));
app.use("/", pagesRouter );
app.use("/users", usersRouter);
app.use("/add", addRouter);
app.use("/calendar", calendarRouter);
app.use("/api", apiRouter);

// 404エラー設定
app.use((req, res) => {
    res.status(404).render("not-found", { message : "ページが見つかりません"});
});

async function startServer() {
    try{
        await db.sequelize.authenticate();
        console.log("PostgreSQL connected.");
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (err) {
        console.error("DB connection failed:", err);
        process.exit(1);
    }
}

startServer();