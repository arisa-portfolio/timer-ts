/**
 * 状態の変化を監視するオブジェクトのインターフェース（Observer）
 */
export interface Observer {
    /**
     * 監視対象（Subject）から通知を受けた時に実行されるメソッド
     * @param event イベント名
     * @param data イベントに伴うデータ
     */
    update(event: string, data?: any): void;
}