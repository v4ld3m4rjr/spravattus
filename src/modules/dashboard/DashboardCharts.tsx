import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../auth/AuthProvider';

export default function DashboardCharts() {
    const { user } = useAuth();
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;

        const fetchData = async () => {
            // Fetch daily logs
            const { data: logs } = await supabase
                .from('daily_logs')
                .select('date, stress_score, depression_mood, energy_level')
                .order('date', { ascending: true })
                .limit(14); // Last 14 days

            if (logs) {
                // Format date
                const formatted = logs.map(l => ({
                    ...l,
                    date: new Date(l.date!).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
                }));
                setData(formatted);
            }
            setLoading(false);
        };

        fetchData();
    }, [user]);

    if (loading) return <div className="animate-pulse h-64 bg-[var(--color-bg-secondary)] rounded-xl"></div>;
    if (data.length === 0) return <div className="p-8 text-center text-[var(--color-text-secondary)]">No data yet. Start tracking to see analytics.</div>;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Mood vs Energy */}
            <div className="card">
                <h3 className="font-semibold mb-6">Mood & Energy Trends</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                            <XAxis dataKey="date" stroke="#666" fontSize={12} tickLine={false} />
                            <YAxis stroke="#666" fontSize={12} tickLine={false} domain={[0, 10]} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1a1d23', border: '1px solid #333' }}
                                itemStyle={{ fontSize: 12 }}
                            />
                            <Line type="monotone" dataKey="depression_mood" name="Depression" stroke="#818cf8" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="energy_level" name="Energy" stroke="#34d399" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Stress Area */}
            <div className="card">
                <h3 className="font-semibold mb-6">Stress Load</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f472b6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#f472b6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                            <XAxis dataKey="date" stroke="#666" fontSize={12} tickLine={false} />
                            <YAxis stroke="#666" fontSize={12} tickLine={false} domain={[0, 100]} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1a1d23', border: '1px solid #333' }}
                            />
                            <Area type="monotone" dataKey="stress_score" stroke="#f472b6" fillOpacity={1} fill="url(#colorStress)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
