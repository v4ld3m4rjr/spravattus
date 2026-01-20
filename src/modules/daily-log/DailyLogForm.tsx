import { useState } from 'react';
import { INITIAL_DATA } from './types';
import type { DailyLogData } from './types';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import { Calendar, Activity, Moon, Brain, AlertCircle, Pill, Dumbbell, Heart } from 'lucide-react';

export default function DailyLogForm() {
    const { user } = useAuth();
    const [formData, setFormData] = useState<DailyLogData>(INITIAL_DATA);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setLoading(true);
        setMessage(null);

        const { error } = await supabase
            .from('daily_logs')
            .insert([
                {
                    user_id: user.id,
                    ...formData,
                    sleep_hours: Number(formData.sleep_hours),
                    sleep_score: Number(formData.sleep_score),
                    stress_score: Number(formData.stress_score),
                    resting_hr: Number(formData.resting_hr),
                    hrv: Number(formData.hrv)
                }
            ]);

        if (error) {
            setMessage({ type: 'error', text: 'Error saving log: ' + error.message });
        } else {
            setMessage({ type: 'success', text: 'Daily log saved successfully!' });
            // Optional: Reset form or redirect
        }
        setLoading(false);
    };

    const renderSlider = (label: string, name: keyof DailyLogData, min = 0, max = 10, step = 1, description?: string) => (
        <div className="mb-6">
            <div className="flex justify-between mb-2">
                <label className="label">{label}</label>
                <span className="text-[var(--color-accent)] font-bold">{formData[name as keyof DailyLogData]}</span>
            </div>
            <input
                type="range"
                name={name}
                min={min}
                max={max}
                step={step}
                value={formData[name as keyof DailyLogData] as number}
                onChange={handleChange}
                className="w-full h-2 bg-[var(--color-bg-tertiary)] rounded-lg appearance-none cursor-pointer accent-[var(--color-accent)]"
            />
            {description && <p className="text-xs text-[var(--color-text-secondary)] mt-1">{description}</p>}
        </div>
    );

    const renderNumberInput = (label: string, name: keyof DailyLogData, icon: React.ReactNode) => (
        <div>
            <label className="label">{label}</label>
            <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
                    {icon}
                </div>
                <input
                    type="number"
                    name={name}
                    value={formData[name as keyof DailyLogData] as number}
                    onChange={handleChange}
                    className="input pl-10"
                    step="0.1"
                />
            </div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Daily Check-in</h1>
                <p className="text-[var(--color-text-secondary)]">Track your progress and health metrics.</p>
            </div>

            {message && (
                <div className={`p-4 mb-6 rounded-md border ${message.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-red-500/10 border-red-500/20 text-red-500'}`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Date & Session */}
                <section className="card">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-[var(--color-accent)]" />
                        General Info
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="label">Date</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="input"
                                required
                            />
                        </div>
                        <div className="flex items-center space-x-3 pt-6">
                            <input
                                type="checkbox"
                                id="spravatto_session"
                                name="spravatto_session"
                                checked={formData.spravatto_session}
                                onChange={handleChange}
                                className="w-5 h-5 rounded border-gray-600 text-[var(--color-accent)] bg-[var(--color-bg-tertiary)] focus:ring-[var(--color-accent)]"
                            />
                            <label htmlFor="spravatto_session" className="label mb-0 cursor-pointer">Spravato Session Today?</label>
                        </div>
                    </div>
                </section>

                {/* Physical Stats */}
                <section className="card">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-[var(--color-accent)]" />
                        Physical Biometrics
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {renderNumberInput('Sleep Hours', 'sleep_hours', <Moon className="w-4 h-4" />)}
                        {renderNumberInput('Sleep Score', 'sleep_score', <Activity className="w-4 h-4" />)}
                        {renderNumberInput('Stress (0-100)', 'stress_score', <AlertCircle className="w-4 h-4" />)}
                        {renderNumberInput('Resting HR', 'resting_hr', <Heart className="w-4 h-4" />)}
                        {renderNumberInput('HRV', 'hrv', <Activity className="w-4 h-4" />)}
                    </div>
                </section>

                {/* Mental Health Scales */}
                <section className="card">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Brain className="w-5 h-5 text-[var(--color-accent)]" />
                        Mental Health Tracking (0-10)
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                        {renderSlider('Energy Level', 'energy_level', 0, 10)}
                        {renderSlider('Depression / Mood', 'depression_mood', 0, 10)}
                        {renderSlider('Euphoria / Mania', 'euphoria_mania', 0, 10, 1, 'Accelerated, not just happy')}
                        {renderSlider('Irritability', 'irritability', 0, 10)}
                        {renderSlider('Anxiety', 'anxiety', 0, 10)}
                        {renderSlider('Obsessive Thoughts (TOC)', 'obsessive_thoughts', 0, 10)}
                        {renderSlider('Sensory Overload', 'sensory_overload', 0, 10)}
                        {renderSlider('Social Masking', 'social_masking', 0, 10)}
                        {renderSlider('Suicide Risk', 'suicide_risk', 0, 10)}
                    </div>
                </section>

                {/* Habits & Notes */}
                <section className="card">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Pill className="w-5 h-5 text-[var(--color-accent)]" />
                        Habits & Notes
                    </h2>
                    <div className="flex gap-6 mb-6">
                        <div className="flex items-center space-x-3">
                            <input
                                type="checkbox"
                                id="took_meds"
                                name="took_meds"
                                checked={formData.took_meds}
                                onChange={handleChange}
                                className="w-5 h-5 rounded bg-[var(--color-bg-tertiary)]"
                            />
                            <label htmlFor="took_meds" className="label mb-0 cursor-pointer">Took Meds?</label>
                        </div>
                        <div className="flex items-center space-x-3">
                            <input
                                type="checkbox"
                                id="exercise"
                                name="exercise"
                                checked={formData.exercise}
                                onChange={handleChange}
                                className="w-5 h-5 rounded bg-[var(--color-bg-tertiary)]"
                            />
                            <label htmlFor="exercise" className="label mb-0 cursor-pointer flex items-center gap-2">
                                Did Exercise? <Dumbbell className="w-4 h-4" />
                            </label>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="label">Daily Notes</label>
                            <textarea
                                name="daily_notes"
                                value={formData.daily_notes}
                                onChange={handleChange}
                                className="input h-24 resize-none"
                                placeholder="How was your day?"
                            />
                        </div>
                        <div>
                            <label className="label">Additional Notes</label>
                            <textarea
                                name="additional_notes"
                                value={formData.additional_notes}
                                onChange={handleChange}
                                className="input h-24 resize-none"
                                placeholder="Any specific triggers or events?"
                            />
                        </div>
                    </div>
                </section>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary px-8 py-3 text-lg shadow-lg shadow-indigo-500/20"
                    >
                        {loading ? <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</span> : 'Save Daily Log'}
                    </button>
                </div>
            </form>
        </div>
    );
}
