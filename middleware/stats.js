/**
 * middleware/stats.js
 * パスごとの閲覧数を算出する
 */

// エクスポート定数views:
// パスごとの閲覧数を格納する
// views = Map([[key = サイトのパス, value = 閲覧数]])
export const views = new Map();

// エクスポート関数countViews(req, res, next):
// リクエスト先のパスの閲覧数をインクリメントする
export const countViews = (req, res, next) => {
    // 定数reqPath:リクエスト先のパス
    const reqPath = req.path;
    // 定数prevCountViews:リクエスト先のパスのこれまでの閲覧数
    // views.get("未閲覧パス")の場合、undefinedの代わりに0を返す
    const prevCountViews = views.get(reqPath) ?? 0;
    // 定数nextCountViews:指定したパスの閲覧数をインクリメントする
    const nextCountViews = prevCountViews + 1;
    // リクエスト先のパスの閲覧数を更新する
    views.set(reqPath, nextCountViews);
    // 次の処理へ制御を渡す
    next();
};