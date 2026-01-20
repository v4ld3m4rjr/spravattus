export interface DailyLogData {
    date: string; // YYYY-MM-DD
    spravatto_session: boolean;
    sleep_hours: number;
    sleep_score: number;
    stress_score: number; // 0-100
    resting_hr: number;
    hrv: number;
    energy_level: number; // 0-10
    depression_mood: number; // 0-10
    euphoria_mania: number; // 0-10
    irritability: number; // 0-10
    anxiety: number; // 0-10
    obsessive_thoughts: number; // 0-10
    sensory_overload: number; // 0-10
    social_masking: number; // 0-10
    suicide_risk: number; // 0-10
    took_meds: boolean;
    exercise: boolean;
    daily_notes: string;
    additional_notes: string;
}

export const INITIAL_DATA: DailyLogData = {
    date: new Date().toISOString().split('T')[0],
    spravatto_session: false,
    sleep_hours: 0,
    sleep_score: 0,
    stress_score: 0,
    resting_hr: 0,
    hrv: 0,
    energy_level: 5,
    depression_mood: 0,
    euphoria_mania: 0,
    irritability: 0,
    anxiety: 0,
    obsessive_thoughts: 0,
    sensory_overload: 0,
    social_masking: 0,
    suicide_risk: 0,
    took_meds: true,
    exercise: false,
    daily_notes: '',
    additional_notes: '',
};
