import { useState } from 'react';
import { INSTRUMENTS } from './instruments';
import type { Instrument } from './instruments';
import AssessmentRunner from './AssessmentRunner';
import { ClipboardList, Play } from 'lucide-react';

export default function AssessmentList() {
    const [selectedInstrument, setSelectedInstrument] = useState<Instrument | null>(null);

    if (selectedInstrument) {
        return (
            <AssessmentRunner
                instrument={selectedInstrument}
                onComplete={() => setSelectedInstrument(null)}
                onCancel={() => setSelectedInstrument(null)}
            />
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
                <ClipboardList className="text-[var(--color-accent)]" />
                <h2 className="text-xl font-bold">Clinical Instruments</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {INSTRUMENTS.map((inst) => (
                    <div key={inst.id} className="card hover:border-[var(--color-accent)] transition-colors group">
                        <h3 className="font-semibold text-lg mb-2">{inst.title}</h3>
                        <p className="text-[var(--color-text-secondary)] text-sm mb-4">{inst.description}</p>
                        <button
                            onClick={() => setSelectedInstrument(inst)}
                            className="btn btn-secondary w-full group-hover:bg-[var(--color-accent)] group-hover:text-white group-hover:border-transparent"
                        >
                            Start Assessment <Play className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
