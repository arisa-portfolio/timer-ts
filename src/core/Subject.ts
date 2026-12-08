import type { Observer } from "./Observer";

/**
 * 状態変化を通知するオブジェクトの抽象クラス（Subject）
 */
export abstract class Subject {
    /** 登録されている監視者（Observer）のリスト */
    private observers: Observer[] = [];

    /**
     * 監視者（Observer）を登録する
     * @param observer 登録するObserverインスタンス
     */
    public addObserver(observer: Observer): void {
        const isAlreadyRegistered = this.observers.includes(observer);
        if (isAlreadyRegistered) {
            return; // すでに登録されているなら何もせず終了
        }
        this.observers.push(observer);
    }

    /**
     * 監視者（Observer）の登録を解除する
     * @param observer 解除するObserverインスタンス
     */
    public removeObserver(observer: Observer): void {
        const targetIndex = this.observers.indexOf(observer);
        const isFound = targetIndex >= 0; // 0以上なら配列内に存在する

        if (isFound) {
            this.observers.splice(targetIndex, 1); // 見つかった位置の要素を1つ削除
        }
    }

    /**
     * 登録されているすべての監視者（Observer）に通知を送る
     * @param event イベント名
     * @param data 渡したいデータ
     */
    protected notifyObservers(event: string, data?: any): void {
        for (const observer of this.observers) {
            observer.update(event, data);
        }
    }
}