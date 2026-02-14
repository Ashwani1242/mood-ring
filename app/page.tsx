"use client";

import { useState } from 'react';
import MoodRing from '@/components/MoodRing';
import MoodDisplay from '@/components/MoodDisplay';
import ShareButton from '@/components/ShareButton';
import { Mood } from '@/lib/moods';

export default function Home() {
    const [currentMood, setCurrentMood] = useState<Mood | null>(null);
    const [isReset, setIsReset] = useState(false);

    const handleMoodReveal = (mood: Mood) => {
        setCurrentMood(mood);
        setIsReset(false);
    };

    return (
        <main
            className={`flex min-h-screen flex-col items-center justify-center p-4 transition-colors duration-1000 ${currentMood ? currentMood.color : 'bg-slate-100'}`}
        >
            <div className="z-10 w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 flex flex-col items-center gap-10 overflow-hidden relative border-4 border-white/50 ring-1 ring-black/5">

                <div className="text-center space-y-3 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-black text-center text-slate-900 tracking-tight">
                        Valentine's <br /><span className="text-pink-600">Mood Ring</span>
                    </h1>
                    <p className="text-slate-500 font-medium text-lg">Tap the ring to discover your vibe</p>
                </div>

                <div className="relative z-10 bg-slate-50 rounded-full p-8 shadow-inner">
                    <MoodRing onMoodReveal={handleMoodReveal} isReset={isReset} />
                </div>

                <div className="w-full relative z-10 min-h-[140px] flex items-center justify-center">
                    <MoodDisplay mood={currentMood} />
                </div>

                {currentMood && (
                    <div className="flex flex-col items-center gap-4 relative z-10 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <ShareButton mood={currentMood} />

                        <button
                            onClick={() => window.location.reload()}
                            className="mt-2 text-slate-400 hover:text-slate-600 font-semibold text-sm transition-colors py-2"
                        >
                            Try Again
                        </button>
                    </div>
                )}
            </div>

            <p className="mt-8 text-white/60 font-medium text-sm drop-shadow-md mix-blend-overlay">Made with no 💖 for Valentine's Day</p>
        </main>
    );
}
