'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Gift, Sparkles, ArrowRight, Heart, Moon, Sun } from 'lucide-react';
import AuroraBackground from '@/components/AuroraBackground';

export default function HomePage() {
    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
        setIsDark(false);
        document.documentElement.classList.remove('dark');
        } else {
        setIsDark(true);
        document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleTheme = () => {
        const nextDark = !isDark;
        setIsDark(nextDark);
        if (nextDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
        }
        window.dispatchEvent(new Event('theme-change'));
    };

    return (
        <AuroraBackground
        showThemeToggle={false}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        >
        <div className="min-h-screen w-full px-4 pb-16 pt-6 sm:px-6">
            {/* Navbar Glassmorphism */}
            <header className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-slate-200/80 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:border-white/15 dark:bg-white/5 sm:px-6">
            <Link
                href="/"
                className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-xl"
            >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-rose-500 to-orange-400 text-white shadow-md shadow-rose-500/25">
                <Gift className="h-5 w-5" />
                </span>
                AaGreats
            </Link>

            <div className="flex items-center gap-2.5 sm:gap-3">
                <Link
                href="/login"
                className="px-2.5 py-2 text-sm font-semibold text-slate-700 transition hover:text-rose-500 dark:text-slate-200 dark:hover:text-white sm:px-3"
                >
                Masuk
                </Link>

                <Link
                href="/login"
                className="rounded-xl bg-gradient-to-r from-rose-500 to-orange-400 px-4 py-2 text-sm font-bold text-white shadow-md shadow-rose-500/25 transition hover:opacity-95"
                >
                Mulai Gratis
                </Link>

                {/* Tombol Ganti Tema di Navbar */}
                <button
                type="button"
                onClick={toggleTheme}
                aria-label="Ganti tema"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 shadow-sm transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-amber-300 dark:hover:bg-white/20"
                >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
            </div>
            </header>

            {/* Hero Section */}
            <main className="mx-auto mt-16 max-w-4xl text-center sm:mt-24">
            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/80 bg-white/80 px-4 py-1.5 text-xs font-semibold text-rose-600 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-rose-300">
                <Sparkles className="h-3.5 w-3.5" />
                Platform Kartu Ucapan Digital Kekinian
                </span>

                <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-6xl">
                Kirim Pesan Spesial dengan{' '}
                <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                    Sentuhan Estetik
                </span>
                </h1>

                <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                Buat kartu ucapan ulang tahun, wisuda, atau pesan manis lengkap dengan
                animasi &amp; tema modern. Bagikan lewat satu link unik tanpa penerima
                perlu repot login.
                </p>

                {/* Tombol CTA */}
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                    href="/login"
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-400 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-500/30 transition hover:scale-[1.02] hover:opacity-95 sm:text-base"
                >
                    Buat Ucapan Sekarang
                    <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                    href="/dashboard"
                    className="inline-flex items-center justify-center rounded-2xl border border-slate-200/80 bg-white/80 px-6 py-3.5 text-sm font-bold text-slate-800 shadow-sm backdrop-blur-md transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20 sm:text-base"
                >
                    Buka Dashboard
                </Link>
                </div>
            </motion.div>

            {/* Kartu Pratinjau Ucapan */}
            <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="mx-auto mt-14 max-w-md rounded-3xl border border-white/80 bg-white/75 p-7 shadow-2xl shadow-purple-200/30 backdrop-blur-2xl dark:border-white/15 dark:bg-white/10 dark:shadow-black/40 sm:mt-16"
            >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-500 dark:bg-rose-500/20 dark:text-rose-400">
                <Heart className="h-6 w-6 fill-current" />
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">
                Selamat Ulang Tahun! 🎉
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Semoga segala impian dan hal baik selalu menyertai langkahmu di tahun
                yang baru ini.
                </p>
            </motion.div>
            </main>
        </div>
        </AuroraBackground>
    );
}