export type Mood = {
  id: string;
  name: string;
  description: string;
  color: string;
  textColor: string;
  emoji: string;
};

export const MOODS: Mood[] = [
  {
    id: 'lovey-dovey',
    name: 'Lovey-Dovey',
    description: "You've been listening to Taylor Swift on repeat.",
    color: 'bg-pink-400',
    textColor: 'text-pink-600',
    emoji: '💕',
  },
  {
    id: 'passionately-single',
    name: 'Passionately Single',
    description: "Feeling flirty and thriving.",
    color: 'bg-red-500',
    textColor: 'text-red-600',
    emoji: '❤️',
  },
  {
    id: 'hopeless-romantic',
    name: 'Hopeless Romantic',
    description: "Waiting for your main character moment.",
    color: 'bg-purple-500',
    textColor: 'text-purple-600',
    emoji: '💜',
  },
  {
    id: 'emotionally-unavailable',
    name: 'Emotionally Unavailable',
    description: "Meh, whatever.",
    color: 'bg-blue-500',
    textColor: 'text-blue-600',
    emoji: '💙',
  },
  {
    id: 'jealous',
    name: 'Jealous of Happy Couples',
    description: "Side-eyeing everyone holding hands.",
    color: 'bg-green-500',
    textColor: 'text-green-600',
    emoji: '💚',
  },
  {
    id: 'anti-valentine',
    name: 'Anti-Valentine Grinch',
    description: "Love is canceled, pizza is forever.",
    color: 'bg-zinc-800',
    textColor: 'text-zinc-600',
    emoji: '🖤',
  },
  {
    id: 'pure-innocent',
    name: 'Pure & Innocent',
    description: "Sending platonic vibes only.",
    color: 'bg-white',
    textColor: 'text-slate-600',
    emoji: '🤍',
  },
  {
    id: 'happy-to-be-here',
    name: 'Just Happy to Be Here',
    description: "Good vibes only.",
    color: 'bg-yellow-400',
    textColor: 'text-yellow-600',
    emoji: '💛',
  },
  {
    id: 'hungry-for-love',
    name: 'Hungry for Love',
    description: "...and actual food.",
    color: 'bg-orange-500',
    textColor: 'text-orange-600',
    emoji: '🧡',
  },
  {
    id: 'too-tired',
    name: 'Too Tired for Romance',
    description: "Is it nap time yet?",
    color: 'bg-gray-400',
    textColor: 'text-gray-600',
    emoji: '🩶',
  },
];
