import { useState } from 'react';
import type { Instrument } from './instruments';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import { ChevronRight } from 'lucide-react';

interface Props {
    instrument: Instrument;
    onComplete: () => void;
    onCancel: () => void;
}

export default function AssessmentRunner({ instrument, onComplete, onCancel }: Props) {
    const { user } = useAuth();
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const question = instrument.questions[currentStep];
    const progress = ((currentStep) / instrument.questions.length) * 100;

    const handleAnswer = async (value: number) => {
        const newAnswers = { ...answers, [question.id]: value };
        setAnswers(newAnswers);

        if (currentStep < instrument.questions.length - 1) {
            setTimeout(() => setCurrentStep(prev => prev + 1), 250); // Small delay for UX
        } else {
            await submit(newAnswers);
        }
    };

    const submit = async (finalAnswers: Record<string, number>) => {
        if (!user) return;
        setIsSubmitting(true);

        const score = Object.values(finalAnswers).reduce((a, b) => a + b, 0);
        const maxScore = instrument.questions.length * 3; // Assuming 0-3 scale
        const severity = instrument.interpretScore(score);

        const { error } = await supabase.from('assessments').insert({
            user_id: user.id,
            type: instrument.id,
            score,
            max_score: maxScore,
            severity_label: severity,
            responses: finalAnswers
        });

        setIsSubmitting(false);
        if (!error) {
            onComplete();
        } else {
            alert('Error saving results. Please try again.');
        }
    };

    return (
        <div className="fixed inset-0 bg-[var(--color-bg-primary)] z-50 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-[var(--border-color)] flex items-center justify-between">
                <button onClick={onCancel} className="text-[var(--color-text-secondary)] hover:text-white">Cancel</button>
                <div className="font-bold">{instrument.title}</div>
                <div className="w-16"></div> {/* Spacer */}
            </div>

            {/* Progress Bar */}
            <div className="h-1 bg-[var(--color-bg-tertiary)] w-full">
                <motion.div
                    className="h-full bg-[var(--color-accent)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                />
            </div>

            {/* Question Area */}
            <div className="flex-1 flex items-center justify-center p-6">
                <AnimatePresence mode="wait">
                    {!isSubmitting ? (
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="w-full max-w-lg"
                        >
                            <h2 className="text-2xl font-semibold mb-8 text-center">{question.text}</h2>
                            <div className="space-y-3">
                                {question.options.map((opt) => (
                                    <button
                                        key={opt.value}
                                        onClick={() => handleAnswer(opt.value)}
                                        className="w-full p-4 rounded-xl border border-[var(--border-color)] bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-tertiary)] hover:border-[var(--color-accent)] transition-all text-left flex items-center justify-between group"
                                    >
                                        <span>{opt.label}</span>
                                        <span className="opacity-0 group-hover:opacity-100 text-[var(--color-accent)]">
                                            <ChevronRight className="w-5 h-5" />
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <div className="text-center">
                            <div className="w-12 h-12 border-4 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                            <p>Saving results...</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
