/**
 * タイマーの状態定義（Timer State）
 */
export const TimerState = {
    Initial: 'Initial',
    Running: 'Running',
    Paused: 'Paused',
    Completed: 'Completed',
} as const;

export type TimerState = typeof TimerState [keyof typeof TimerState];

/**
 * アラームの状態定義（AlarmState）
 */
export const AlarmState = {
    Initial: 'Initial',
    SettingComplete: 'SettingComplete',
    Registered: 'Registered',
    Ringing: 'Ringing',
    Snoozing: 'Snoozing',
    SnoozeRinging: 'SnoozeRinging',
} as const;

export type AlarmState = typeof AlarmState [keyof typeof AlarmState];