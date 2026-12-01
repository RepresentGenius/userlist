/** 
 * middleware/logger.js
 * リクエストのメソッド、パス、ステータス、応答時間を記録する
*/

// エクスポート関数:logger(req, res, next)
// リクエストの内容をターミナルに表示する
// 表示内容："メソッド" "パス" "ステータス" "応答時間ms"
export const logger = (req, res, next) => {
    // 定数start:リクエスト受信時の現在時刻
    const start = Date.now();
    // 定数method:リクエストのメソッド
    const method = req.method;
    // 定数path:リクエスト先のパス
    const path = req.originalUrl;
    // 定数status:レスポンスのステータス
    const status = res.statusCode;
    // レスポンス送信終了時に応答時間を算出し、リクエストの内容を表示
    res.on("finish", () => {
        // 定数finish:レスポンス送信終了時の現在時刻
        const finish = Date.now();
        // 定数resTimes:応答時間
        const resTimes = finish - start;
        // ターミナルにリクエストのメソッド、パス、ステータス、応答時間を表示
        console.log(`${method} ${path} ${status} ${resTimes}ms`);
    });
    // 次の処理へ制御を渡す
    next();
};