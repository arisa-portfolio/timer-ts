/**
 * アプリケーション全体で使用する定数定義（AppConstants）
 */
export const APP_CONFIG = {
    /** アラームの最大登録件数（要件: 最大5件） */
    MAX_ALARM_COUNT: 5,

    /** タイマー履歴の最大保持件数（要件: 最大5件） */
    MAX_TIMER_HISTORY_COUNT: 5,

    /** スヌーズ時間（分）（要件: 5分間） */
    SNOOZE_DURATION_MINUTES: 5,
} as const;