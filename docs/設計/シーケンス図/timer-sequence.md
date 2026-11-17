# タイマーシーケンス図

## 1. タイマーを設定して開始する

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Timer as タイマー
    participant Notification as 通知管理

    User->>+UI: ドラムロールで時間を選択する（00:00:00以外）
    UI->>+Timer: 設定時間を渡す
    Timer-->>-UI: 設定完了
    UI->>-User: 開始ボタンを活性化して表示
    
    User->>+UI: 開始ボタンを押す
    UI->>+Timer: タイマー開始を依頼
    Timer->>Timer: カウントダウンを開始

    loop 残り時間が0秒になるまで
        Timer->>Timer: カウントダウン
        Timer->>UI: 残り時間を通知
        UI->>User: 残り時間を表示
    end

    Timer->>+Notification: タイマー通知を依頼
    Notification->>Notification: 通知音を再生
    Notification->>+UI: タイマー通知を開始
    Notification-->>-Timer: 通知開始完了
    Timer-->>-UI: カウントダウン終了
    UI->>-User: カウントダウン終了画面を表示
```

## 2. タイマーを一時停止して再開する

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Timer as タイマー

    User->>UI: 一時停止ボタンを押す
    UI->>+Timer: 一時停止を依頼
    Timer->>Timer: カウントダウンを停止
    Timer-->>-UI: 一時停止完了
    UI->>User: 一時停止中を表示

    User->>UI: 再開ボタンを押す
    UI->>+Timer: 再開を依頼
    Timer->>Timer: カウントダウンを再開
    Timer->>UI: カウントダウン再開を通知
    UI->>User: 残り時間を表示
```

## 3. タイマーをキャンセルする

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Timer as タイマー

    User->>UI: キャンセルボタンを押す
    UI->>+Timer: キャンセルを依頼
    Timer->>Timer: カウントダウンを停止
    Timer->>Timer: 設定時間を初期値（00:00:00）にリセット
    Timer-->>-UI: キャンセル完了
    UI->>User: 初期画面を表示
```

## 4. タイマーが時間切れになる

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Timer as タイマー
    participant Notification as 通知管理
    participant History as 履歴

    User->>UI: 停止ボタンを押す
    UI->>+Notification: 通知停止を依頼
    Notification->>Notification: 通知音を停止
    Notification-->>-UI: 通知停止完了

    UI->>+Timer: 停止を依頼
    Timer->>Timer: タイマーを停止
    Timer->>History: 設定時間を渡す
    History->>History: 履歴を保存
    History-->>Timer: 保存完了
    Timer-->>-UI: 停止完了
    UI->>User: 初期画面を表示
```