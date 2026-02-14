"use client";

import { Share2, Check } from 'lucide-react';
import { useState } from 'react';
import { Mood } from '@/lib/moods';

interface ShareButtonProps {
    mood: Mood;
}

export default function ShareButton({ mood }: ShareButtonProps) {
    const [copied, setCopied] = useState(false);

    const handleShare = async () => {
        const text = `I got "${mood.name}" ${mood.emoji} on the Valentine's Mood Ring! What's your vibe?`;
        const url = window.location.href;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: "Valentine's Mood Ring",
                    text: text,
                    url: url,
                });
                return;
            } catch (err) {
                console.log('Share canceled or failed', err);
            }
        }

        try {
            await navigator.clipboard.writeText(`${text} ${url}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    };

    return (
        <button
            onClick={handleShare}
            className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
        >
            {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            {copied ? 'Copied to Clipboard!' : 'Share Result'}
        </button>
    );
}
