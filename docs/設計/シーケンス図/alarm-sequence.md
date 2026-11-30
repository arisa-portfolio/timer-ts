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
    participant Storage as LocalStorage

    User->>+UI: ドラムロールで時刻を選択する
    UI->>+Alarm: 設定時刻を渡す
    Alarm-->>-UI: 設定時刻を受け取る
    UI->>-User: 時間設定完了画面を表示

    User->>+UI: 設定ボタンを押す
    UI->>+Alarm: 登録を依頼（初期状態: ON）

    alt 重複時刻あり または 5件超過の場合
        Alarm->>UI: 登録エラーを通知
        UI->>User: エラーポップアップを表示
    else 登録可能な場合
        Alarm->>Alarm: アラームを登録（enabled: true）
        Alarm->>+Storage: アラーム一覧を保存
        Storage-->>-Alarm: 保存完了
        Alarm->>UI: 登録完了を通知
        UI->>User: 登録済みアラーム一覧を表示
    end

    Alarm-->>-UI: 処理完了
    UI->>-User: 画面更新完了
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
    UI->>User: 通知ポップアップを表示

    User->>+UI: 停止ボタンを押す
    UI->>+Notification: 通知停止を依頼
    Notification->>Notification: 通知音を停止
    Notification->>+Alarm: アラーム通知停止を依頼
    Alarm->>Alarm: アラーム状態を停止
    Alarm-->>-Notification: 停止完了
    Notification-->>-UI: 通知停止完了
    UI->>-User: 初期画面を表示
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
    UI->>User: 通知ポップアップを表示

    User->>+UI: スヌーズボタンを押す
    UI->>+Notification: 通知停止を依頼
    Notification->>Notification: 通知音を停止
    Notification-->>-UI: 通知停止完了

    UI->>+Alarm: スヌーズ登録を依頼
    Alarm->>Notification: 5分後の再通知をタイマー設定
    Alarm-->>-UI: スヌーズ設定完了
    UI->>User: スヌーズ完了メッセージを表示
    UI->>-User: スヌーズ中表示（ラベル追加・ON／OFF不可）

    note over Alarm,Notification: 5分経過後
    Notification->>Notification: 5分経過を検知
    Notification->>Notification: 通知音を再生
    Notification->>+UI: スヌーズ再通知を開始
    UI->>-User: スヌーズ再通知ポップアップを表示
```

## 4. アラームを削除する

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Alarm as アラーム
    participant Storage as LocalStorage

    User->>+UI: ゴミ箱アイコンを押す
    UI->>+Alarm: アラームの削除を依頼
    Alarm->>Alarm: 登録アラームを削除
    Alarm->>+Storage: 更新後のアラーム一覧を保存（LocalStorage）
    Storage-->>-Alarm: 保存完了
    Alarm-->>-UI: 削除完了
    UI->>-User: アラーム一覧画面を更新
```