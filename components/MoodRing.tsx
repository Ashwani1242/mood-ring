"use client";

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mood, MOODS } from '@/lib/moods';
import confetti from 'canvas-confetti';
import { playDing, playClick as playClickSound } from '@/lib/sounds';

interface MoodRingProps {
    onMoodReveal: (mood: Mood) => void;
    isReset: boolean;
}

export default function MoodRing({ onMoodReveal, isReset }: MoodRingProps) {
    const [isAnimating, setIsAnimating] = useState(false);
    const [currentColor, setCurrentColor] = useState('bg-slate-300');
    const [displayText, setDisplayText] = useState('Tap Me');

    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const handleRingClick = () => {
        if (isAnimating) return;

        playClickSound();
        setIsAnimating(true);
        setDisplayText('Reading Vibe...');

        const cycleDuration = 3000;
        const intervalTime = 100;
        const startTime = Date.now();

        if (intervalRef.current) clearInterval(intervalRef.current);

        intervalRef.current = setInterval(() => {
            const timeElapsed = Date.now() - startTime;

            if (timeElapsed >= cycleDuration) {
                finishAnimation();
                return;
            }

            const randomMood = MOODS[Math.floor(Math.random() * MOODS.length)];
            setCurrentColor(randomMood.color);
        }, intervalTime);
    };

    const finishAnimation = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }

        const finalMood = MOODS[Math.floor(Math.random() * MOODS.length)];
        setCurrentColor(finalMood.color);
        setIsAnimating(false);
        setDisplayText('');

        playDing();

        onMoodReveal(finalMood);

        const scalar = 2;
        const unicorn = confetti.shapeFromText({ text: '🦄', scalar });

        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FF69B4', '#FF0000', '#800080']
        });
    };

    return (
        <div className="relative group cursor-pointer flex flex-col items-center justify-center" onClick={handleRingClick}>
            <motion.div
                className={`w-64 h-64 rounded-full shadow-2xl transition-colors duration-200 border-[16px] border-slate-200/50 flex items-center justify-center relative overflow-hidden backdrop-blur-md ${currentColor}`}
                animate={{
                    scale: isAnimating ? [1, 1.05, 1] : 1,
                    rotate: isAnimating ? [0, 5, -5, 0] : 0,
                    filter: isAnimating ? ["brightness(1)", "brightness(1.2)", "brightness(1)"] : "brightness(1)",
                }}
                transition={{
                    duration: 0.5,
                    repeat: isAnimating ? Infinity : 0
                }}
                style={{
                    boxShadow: "inset 10px 10px 40px rgba(0,0,0,0.2), inset -10px -10px 40px rgba(255,255,255,0.4), 0 20px 40px -10px rgba(0,0,0,0.3)"
                }}
            >
                <div className="absolute top-8 left-8 w-24 h-12 bg-gradient-to-br from-white/60 to-transparent rounded-full blur-md transform -rotate-45 pointer-events-none" />
                <div className="absolute bottom-4 right-4 w-16 h-8 bg-black/10 rounded-full blur-xl pointer-events-none" />
                <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/10 pointer-events-none rounded-full" />
            </motion.div>

            <AnimatePresence>
                {!isAnimating && displayText && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-20 pointer-events-none mt-32"
                    >
                        <span className="text-slate-800/60 font-medium text-lg tracking-widest uppercase py-1 px-3 rounded-full bg-white/30 backdrop-blur-md border border-white/40 shadow-sm">
                            {displayText}
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
