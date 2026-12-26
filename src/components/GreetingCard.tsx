'use client';

import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { GreetingTheme } from '@/types/greeting';
import { PartyPopper, Sparkles } from 'lucide-react';

interface GreetingCardProps {
    title: string;
    recipientName: string;
    senderName?: string;
    message: string;
    theme: GreetingTheme;
    }

    const themeStyles: Record<
    GreetingTheme,
    { bg: string; card: string; accent: string; text: string; subtext: string; badge: string }
    > = {
    rose: {
        bg: 'bg-gradient-to-br from-rose-200 via-pink-100 to-orange-100',
        card: 'bg-white/85 border-white/80',
        accent: 'text-rose-500',
        text: 'text-slate-800',
        subtext: 'text-slate-500',
        badge: 'bg-rose-100 text-rose-600',
    },
    ocean: {
        bg: 'bg-gradient-to-br from-sky-200 via-blue-100 to-indigo-200',
        card: 'bg-white/85 border-white/80',
        accent: 'text-blue-600',
        text: 'text-slate-800',
        subtext: 'text-slate-500',
        badge: 'bg-blue-100 text-blue-700',
    },
    sunset: {
        bg: 'bg-gradient-to-br from-amber-200 via-orange-200 to-rose-200',
        card: 'bg-white/85 border-white/80',
        accent: 'text-orange-500',
        text: 'text-slate-800',
        subtext: 'text-slate-500',
        badge: 'bg-orange-100 text-orange-600',
    },
    emerald: {
        bg: 'bg-gradient-to-br from-emerald-200 via-teal-100 to-cyan-100',
        card: 'bg-white/85 border-white/80',
        accent: 'text-emerald-600',
        text: 'text-slate-800',
        subtext: 'text-slate-500',
        badge: 'bg-emerald-100 text-emerald-700',
    },
    dark: {
        bg: 'bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-800',
        card: 'bg-slate-800/80 border-slate-700/80',
        accent: 'text-amber-400',
        text: 'text-slate-100',
        subtext: 'text-slate-400',
        badge: 'bg-amber-400/15 text-amber-300',
    },
    };

    export default function GreetingCard({
    title,
    recipientName,
    senderName,
    message,
    theme,
    }: GreetingCardProps) {
    const style = themeStyles[theme] || themeStyles.rose;

    const fireConfetti = () => {
        confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        });
    };

    return (
        <div className={`w-full rounded-[2rem] p-6 sm:p-10 transition-colors duration-500 ${style.bg}`}>
        <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`mx-auto max-w-lg rounded-3xl border p-8 text-center shadow-2xl backdrop-blur-xl ${style.card}`}
        >
            <div
            className={`mb-5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${style.badge}`}
            >
            <Sparkles className="h-3.5 w-3.5" />
            Pesan Spesial
            </div>

            <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${style.accent}`}>
            {title || 'Judul Ucapanmu'}
            </h2>

            <p className={`mt-3 text-sm font-medium ${style.subtext}`}>
            Untuk: <span className={`font-bold ${style.text}`}>{recipientName || 'Nama Penerima'}</span>
            </p>

            <div className={`my-6 h-px w-20 mx-auto opacity-30 bg-current ${style.accent}`} />

            <p className={`whitespace-pre-line text-base leading-relaxed ${style.text}`}>
            {message ||
                'Tulis pesan tulus atau ucapan spesialmu di sini. Pratinjau akan langsung muncul secara otomatis.'}
            </p>

            {senderName && (
            <p className={`mt-8 text-sm italic ${style.subtext}`}>
                — dari <span className={`font-bold not-italic ${style.text}`}>{senderName}</span>
            </p>
            )}

            <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={fireConfetti}
            className={`mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shadow-sm transition ${style.badge}`}
            >
            <PartyPopper className="h-4 w-4" />
            Rayakan dengan Konfeti
            </motion.button>
        </motion.div>
        </div>
    );
    }