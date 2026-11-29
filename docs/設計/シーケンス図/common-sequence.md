# 共通シーケンス図

## 1. アプリを起動する

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Timer as タイマー
    participant Alarm as アラーム
    participant Storage as LocalStorage

    User->>+UI: アプリを起動する

    UI->>+Timer: 初期化を依頼
    Timer->>+Storage: 保存済みタイマー履歴の読み込みを依頼
    Storage-->>-Timer: タイマー履歴を返却
    Timer-->>-UI: 初期化完了（00:00:00）

    UI->>+Alarm: 初期化を依頼
    Alarm->>+Storage: 保存済みアラームの読み込みを依頼
    Storage-->>-Alarm: アラーム一覧・ON／OFF状態を返却
    Alarm-->>-UI: 初期化完了（00:00）

    UI->>-User: 初期画面を表示（登録済みアラーム・タイマー履歴を反映）
```

## 2. 通知が競合する

> タイマー通知が鳴っている最中に、アラーム通知が発生した場合

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Timer as タイマー
    participant Alarm as アラーム
    participant Notification as 通知管理

    Timer->>Notification: タイマー通知を依頼
    Notification->>Notification: 通知音を再生
    Notification->>+UI: タイマー通知を開始
    UI->>User: タイマー通知を表示

    Alarm->>Notification: アラーム通知を依頼
    Notification->>Notification: 鳴動中チェック（タイマー鳴動中）
    Notification->>Notification: アラーム通知を待機リストに追加

    User->>+UI: 停止ボタンを押す
    UI->>+Notification: 通知停止を依頼
    Notification->>Notification: タイマー通知音を停止
    Notification-->>-UI: 停止完了

    Notification->>Notification: 待機リストからアラーム通知を取り出す
    Notification->>Notification: アラーム通知音を再生
    Notification->>+UI: アラーム通知を開始
    UI->>-User: アラーム通知を表示
```

## 3. 複数のアラーム通知が発生する

> アラームAが鳴っている間に、アラームB・Cの通知時刻になった場合

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Alarm as アラーム
    participant Notification as 通知管理

    Alarm->>Notification: アラームAの通知を依頼
    Notification->>Notification: 通知音を再生
    Notification->>+UI: アラームAの通知を開始
    UI->>User: アラームAのポップアップを表示

    Alarm->>Notification: アラームBの通知を依頼
    Notification->>Notification: アラームBを待機リストに追加

    Alarm->>Notification: アラームCの通知を依頼
    Notification->>Notification: アラームCを待機リストに追加

    User->>+UI: アラームAの停止ボタンを押す
    UI->>+Notification: 通知停止を依頼
    Notification->>Notification: アラームAの通知音を停止
    Notification-->>-UI: 停止完了

    Notification->>Notification: アラームBの通知音を再生
    Notification->>+UI: アラームBの通知を開始
    UI->>User: アラームBのポップアップを表示

    User->>+UI: アラームBの停止ボタンを押す
    UI->>+Notification: 通知停止を依頼
    Notification->>Notification: アラームBの通知音を停止
    Notification-->>-UI: 停止完了

    Notification->>Notification: アラームCの通知音を再生
    Notification->>UI: アラームCの通知を開始
    UI->>-User: アラームCのポップアップを表示
```

## 4. 通知が待機している状態

> 現在の通知が鳴っている間に後続の通知が発生したら、現在の通知が終わるまで待機する。<br>
> 現在の通知が終了したら、待機中の通知を表示する。

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Timer as タイマー
    participant Alarm as アラーム
    participant Notification as 通知管理

    Timer->>Notification: タイマー通知を依頼
    Notification->>+UI: タイマー通知を開始
    UI->>-User: タイマー通知を表示

    Alarm->>Notification: アラームAの通知を依頼
    Notification->>Notification: アラームAを待機リストに追加

    Alarm->>Notification: アラームBの通知を依頼
    Notification->>Notification: アラームBを待機リストに追加

    Note over Notification: 待機中の通知あり（キューに保持）
```

## 5. タブを切り替える（タイマー ⇄ アラーム）

> タブ切り替え時に、切り替え先の最新データ（アラーム一覧またはタイマー履歴）を LocalStorage から再読み込みして表示更新する。

```mermaid
sequenceDiagram
    autonumber
    actor User as ユーザー
    participant UI as 画面
    participant Timer as タイマー
    participant Alarm as アラーム
    participant Storage as LocalStorage

    alt アラームタブへ切り替える場合
        User->>+UI: アラームタブを押す
        UI->>+Alarm: 最新情報の読み込みを依頼
        Alarm->>+Storage: 保存済みアラームの読み込みを依頼
        Storage-->>-Alarm: アラーム一覧・ON／OFF状態を返却
        Alarm-->>-UI: 読み込み完了
        UI->>-User: アラーム画面を表示（最新アラーム情報を反映）
    else タイマータブへ切り替える場合
        User->>+UI: タイマータブを押す
        UI->>+Timer: 最新情報の読み込みを依頼
        Timer->>+Storage: 保存済みタイマー履歴の読み込みを依頼
        Storage-->>-Timer: タイマー履歴を返却
        Timer-->>-UI: 読み込み完了
        UI->>-User: タイマー画面を表示（最新タイマー履歴を反映）
    end
```