export interface Question {
    id: string;
    text: string;
    options: { label: string; value: number }[];
}

export interface Instrument {
    id: string; // 'phq-9', 'gad-7'
    title: string;
    description: string;
    questions: Question[];
    interpretScore: (score: number) => string;
}

export const PHQ9: Instrument = {
    id: 'phq-9',
    title: 'PHQ-9 (Depression)',
    description: 'Patient Health Questionnaire-9 to screen for depression.',
    questions: [
        'Little interest or pleasure in doing things',
        'Feeling down, depressed, or hopeless',
        'Trouble falling or staying asleep, or sleeping too much',
        'Feeling tired or having little energy',
        'Poor appetite or overeating',
        'Feeling bad about yourself — or that you are a failure or have let yourself or your family down',
        'Trouble concentrating on things, such as reading the newspaper or watching television',
        'Moving or speaking so slowly that other people could have noticed? Or the opposite',
        'Thoughts that you would be better off dead or of hurting yourself in some way'
    ].map((text, i) => ({
        id: `q${i + 1}`,
        text,
        options: [
            { label: 'Not at all', value: 0 },
            { label: 'Several days', value: 1 },
            { label: 'More than half the days', value: 2 },
            { label: 'Nearly every day', value: 3 }
        ]
    })),
    interpretScore: (score) => {
        if (score <= 4) return 'Minimal depression';
        if (score <= 9) return 'Mild depression';
        if (score <= 14) return 'Moderate depression';
        if (score <= 19) return 'Moderately severe depression';
        return 'Severe depression';
    }
};

export const GAD7: Instrument = {
    id: 'gad-7',
    title: 'GAD-7 (Anxiety)',
    description: 'Generalized Anxiety Disorder-7 screener.',
    questions: [
        'Feeling nervous, anxious or on edge',
        'Not being able to stop or control worrying',
        'Worrying too much about different things',
        'Trouble relaxing',
        'Being so restless that it is hard to sit still',
        'Becoming easily annoyed or irritable',
        'Feeling afraid as if something awful might happen'
    ].map((text, i) => ({
        id: `q${i + 1}`,
        text,
        options: [
            { label: 'Not at all', value: 0 },
            { label: 'Several days', value: 1 },
            { label: 'More than half the days', value: 2 },
            { label: 'Nearly every day', value: 3 }
        ]
    })),
    interpretScore: (score) => {
        if (score <= 4) return 'Minimal anxiety';
        if (score <= 9) return 'Mild anxiety';
        if (score <= 14) return 'Moderate anxiety';
        return 'Severe anxiety';
    }
};

export const INSTRUMENTS = [PHQ9, GAD7];
