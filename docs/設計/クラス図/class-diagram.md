# クラス図

```mermaid
classDiagram
    %% --- オブザーバーパターンの基底クラス・インターフェース ---
    class Observer {
        <<interface>>
        + update(event: string, data: any) void
    }

    class Subject {
        <<abstract>>
        - observers: Observer[]

        + addObserver(observer: Observer) void
        + removeObserver(observer: Observer) void
        + notifyObservers(event: string, data: any) void
    }

    %% --- 定数・列挙型（as const / enum）---
    class AppConstants {
        <<constants>>
        + MAX_ALARM_COUNT: number = 5
        + MAX_TIMER_HISTORY_COUNT: number = 5
        + SNOOZE_DURATION_MINUTES: number = 5
    }
    
    class TimerState {
        <<enumeration>>
        Initial
        Running
        Paused
        Completed
    }

    class AlarmState {
        <<enumeration>>
        Initial
        SettingComplete
        Registered
        Ringing
        Snoozing
        SnoozeRinging
    }

    %% --- 機能モデル ---
    class Timer {
        - hours: number
        - minutes: number
        - seconds: number
        - remainingSeconds: number
        - state: TimerState
        - intervalId: number | null

        + setTime(h: number, m: number, s: number) boolean
        + start() void
        + pause() void
        + resume() void
        + cancel() void
        + stop() void
        + getRemainingTime() string
        + getState() TimerState
        - tick() void
    }

    class Alarm {
        - id: string
        - time: string
        - enabled: boolean
        - state: AlarmState
        - isSnoozed: boolean
        - snoozeTime: string | null

        + getId() string
        + getTime() string
        + isEnabled() boolean
        + getState() AlarmState
        + getIsSnoozed() boolean
        + getSnoozeTime() string | null
        + toggle() void
        + setSnooze(minutes: number) void
        + clearSnooze() void
    }

    class AlarmManager {
        - alarms: Alarm[]

        + addAlarm(time: string) boolean
        + deleteAlarm(id: string) void
        + toggleAlarm(id: string) void
        + snoozeAlarm(id: string) void
        + checkTriggers(currentTime: string) Alarm[]
        + getAlarms() Alarm[]
        - isDuplicate(time: string) boolean
    }

    class NotificationManager {
        - currentNotification: NotificationRequest | null
        - queue: NotificationRequest[]
        - audio: HTMLAudioElement

        + requestNotification(request: NotificationRequest) void
        + stopCurrentNotification() void
        - playSound() void
        - stopSound() void
        - processNextQueue() void
    }

    class StorageManager {
        + saveAlarms(alarms: Alarm[]) void
        + loadAlarms() Alarm[]
        + saveTimerHistory(record: TimerHistoryRecord) void
        + loadTimerHistory() TimerHistoryRecord[]
    }

    %% --- データ構造・レスポンス用クラス ---
    class TimerHistoryRecord {
        - id: string
        - setTime: string
        - completedAt: string
        
        + getId() string
        + getSetTime() string
        + getCompletedAt() string
    }

    class NotificationRequest {
        - id: string
        - type: string
        - message: string

        + getId() string
        + getType() string
        + getMessage() string
    }

    %% --- 画面統括・イベント監視者 ---
    class App {
        - timer: Timer
        - alarmManager: AlarmManager
        - notificationManager: NotificationManager
        - storageManager: StorageManager

        + init() void
        + bindEvents() void
        + render() void
        + update(event: string, data: any) void
    }

    %% --- クラス間の関係性 ---
    Subject <|-- Timer : 継承（通知機能）
    Subject <|-- AlarmManager : 継承（通知機能）
    Observer <|.. App : 実装（画面監視）

    App --> Timer : 利用
    App --> AlarmManager : 利用
    App --> NotificationManager : 利用
    App --> StorageManager : 利用

    AlarmManager "1" *-- "0..5" Alarm : 所有
    AlarmManager ..> AppConstants : 参照
    StorageManager ..> AppConstants : 参照

    NotificationManager --> NotificationRequest : 利用
    StorageManager ..> Alarm : 依存
    StorageManager ..> TimerHistoryRecord : 依存

    Timer --> TimerState : 状態参照
    Alarm --> AlarmState: 状態参照
```