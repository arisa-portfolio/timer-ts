# アラームシーケンス図

| 登場人物 | 主な役割 |
| :----- | :------- |
| ユーザー | ボタン操作を行う |
| 画面 | ユーザー操作を受け取り、画面を表示する |
| アラーム | 設定時刻の管理、アラームの開始・停止を判断する |
| 通知管理 | 指示を受けて通知を開始・停止する |

## 1. アラームを設定して登録する

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Alarm as アラーム

    User->>UI: ドラムロールで時刻を選択する
    User->>UI: 画面のドラムロール以外を押す
    UI->>+Alarm: 設定時刻を渡す
    Alarm-->>-UI: 設定時刻を受け取る

    User->>UI: 設定ボタンを押す
    UI->>+Alarm: 登録を依頼
    Alarm->>Alarm: アラームを登録
    Alarm-->>-UI: 登録完了
    UI->>User: 登録済みアラームを表示
```

## 2. アラームが鳴って停止する

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Alarm as アラーム
    participant Notification as 通知管理

    Alarm->>Alarm: 設定時刻になる
    Alarm->>+Notification: アラーム通知を依頼
    Notification->>Notification: 通知音を再生
    Notification->>+UI: アラーム通知を開始
    UI->>User: ポップアップを表示

    User->>UI: 停止ボタンを押す
    UI->>Notification: 通知停止を依頼
    Notification->>Notification: 通知音を停止
    Notification->>Alarm: アラーム通知停止を依頼

    Notification-->>-UI: 通知停止完了
    Alarm->>Alarm: アラームを停止
    UI->>User: 初期画面を表示
```

## 3. アラームをスヌーズする

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Alarm as アラーム
    participant Notification as 通知管理

    Alarm->>Alarm: 設定時刻になる
    Alarm->>+Notification: アラーム通知を依頼
    Notification->>Notification: 通知音を再生
    Notification->>+UI: アラーム通知を開始
    UI->>User: ポップアップを表示

    User->>UI: スヌーズボタンを押す
    UI->>Notification: 通知停止を依頼
    Notification->>Notification: 通知音を停止
    Notification-->>-UI: 通知停止完了

    UI->>+Alarm: スヌーズを依頼
    Alarm->>Notification: 5分後の通知を依頼
    Alarm-->>-UI: スヌーズ設定完了
    UI->>User: スヌーズ完了通知を3秒表示
    UI->>User: スヌーズ中を表示

    loop 5分経過後
        Notification->>Notification: 5分経過
        Notification->>Notification: 通知音を再生
        Notification->>+UI: スヌーズ通知を開始
        UI->>User: スヌーズ通知ポップアップを表示
    end
```

## 4. アラームを削除する

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Alarm as アラーム

    User->>UI: ゴミ箱アイコンを押す
    UI->>+Alarm: アラームの削除を依頼
    Alarm->>Alarm: 登録アラームを削除
    Alarm-->>-UI: 削除完了
    UI->>User: 一覧を更新
```