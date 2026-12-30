'use client';

import confetti from 'canvas-confetti';
import { Sparkles, PartyPopper } from 'lucide-react';
import { GreetingTheme } from '@/types/greeting';

interface GreetingCardProps {
    title: string;
    recipientName: string;
    senderName?: string | null;
    message: string;
    theme: GreetingTheme;
    }

    const themeStyles: Record<
    GreetingTheme,
    { wrapper: string; badge: string; title: string; button: string }
    > = {
    rose: {
        wrapper: 'from-rose-500/30 via-purple-500/25 to-pink-500/30',
        badge: 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-200',
        title: 'from-rose-500 via-pink-500 to-purple-500',
        button: 'bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/20 dark:text-rose-200',
    },
    ocean: {
        wrapper: 'from-blue-500/30 via-cyan-500/25 to-indigo-500/30',
        badge: 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-200',
        title: 'from-blue-500 via-cyan-500 to-indigo-500',
        button: 'bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-500/20 dark:text-blue-200',
    },
    sunset: {
        wrapper: 'from-orange-500/30 via-rose-500/25 to-amber-500/30',
        badge: 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-200',
        title: 'from-orange-500 via-rose-500 to-amber-500',
        button: 'bg-orange-50 text-orange-600 hover:bg-orange-100 dark:bg-orange-500/20 dark:text-orange-200',
    },
    emerald: {
        wrapper: 'from-emerald-500/30 via-teal-500/25 to-cyan-500/30',
        badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200',
        title: 'from-emerald-500 via-teal-500 to-cyan-500',
        button: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-500/20 dark:text-emerald-200',
    },
    dark: {
        wrapper: 'from-purple-600/40 via-indigo-900/50 to-amber-500/30',
        badge: 'bg-amber-500/20 text-amber-300',
        title: 'from-amber-200 via-yellow-300 to-amber-500',
        button: 'bg-amber-500/20 text-amber-200 hover:bg-amber-500/30',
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
    const isDarkCard = theme === 'dark';

    const triggerConfetti = () => {
        confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        });
    };

    return (
        <div
        className={`rounded-3xl bg-gradient-to-br p-1.5 shadow-2xl backdrop-blur-xl transition-all duration-500 ${style.wrapper}`}
        >
        <div
            className={`relative overflow-hidden rounded-[22px] px-6 py-10 text-center sm:px-10 sm:py-12 ${
            isDarkCard
                ? 'bg-slate-950/90 text-white'
                : 'bg-white/95 text-slate-800 dark:bg-slate-900/85 dark:text-white'
            }`}
        >
            {/* Badge */}
            <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold ${style.badge}`}
            >
            <Sparkles className="h-3.5 w-3.5" />
            Pesan Spesial
            </span>

            {/* Judul dengan Font Hadiah (Playfair Display) */}
            <h2
            className={`mt-5 bg-gradient-to-r bg-clip-text font-serif text-3xl font-bold italic tracking-tight text-transparent sm:text-4xl ${style.title}`}
            >
            {title || 'Selamat Ulang Tahun!'}
            </h2>

            <p
            className={`mt-2 text-sm font-medium ${
                isDarkCard ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'
            }`}
            >
            Untuk:{' '}
            <span className={isDarkCard ? 'font-bold text-white' : 'font-bold text-slate-900 dark:text-white'}>
                {recipientName || 'Nama Penerima'}
            </span>
            </p>

            {/* Isi Pesan */}
            <p
            className={`mx-auto mt-6 max-w-md whitespace-pre-line text-sm leading-relaxed sm:text-base ${
                isDarkCard ? 'text-slate-200' : 'text-slate-600 dark:text-slate-200'
            }`}
            >
            {message || 'Tulis pesan tulus atau ucapan spesialmu di sini. Pratinjau akan langsung muncul secara otomatis.'}
            </p>

            {senderName && (
            <p
                className={`mt-5 font-serif text-sm italic ${
                isDarkCard ? 'text-amber-300' : 'text-slate-500 dark:text-slate-400'
                }`}
            >
                — Dari {senderName}
            </p>
            )}

            {/* Tombol Konfeti */}
            <div className="mt-8">
            <button
                type="button"
                onClick={triggerConfetti}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition sm:text-sm ${style.button}`}
            >
                <PartyPopper className="h-4 w-4" />
                Rayakan dengan Konfeti
            </button>
            </div>
        </div>
        </div>
    );
}