"use client";

import { motion } from 'framer-motion';
import { Mood } from '@/lib/moods';

interface MoodDisplayProps {
    mood: Mood | null;
}

export default function MoodDisplay({ mood }: MoodDisplayProps) {
    if (!mood) return null;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-4 max-w-sm mx-auto p-2"
        >
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="text-8xl drop-shadow-sm filter"
            >
                {mood.emoji}
            </motion.div>

            <div className="space-y-2">
                <h2 className={`text-3xl font-black ${mood.textColor} tracking-tight`}>
                    {mood.name}
                </h2>
                <p className="text-slate-700 text-xl font-medium leading-relaxed">
                    "{mood.description}"
                </p>
            </div>
        </motion.div>
    );
}
