'use client';

import { useEffect, useState } from 'react';
import AuthForm from '@/components/AuthForm';
import Link from 'next/link';
import { ArrowLeft, Moon, Sun } from 'lucide-react';

export default function LoginPage() {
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
    };

    return (
        <main
        className={`relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-12 transition-colors duration-500 ${
            isDark ? 'bg-[#07070b] text-white' : 'bg-[#f8f9fc] text-slate-900'
        }`}
        >
        {/* Latar Belakang Animated Aurora (Ungu, Biru, Merah) */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
            {/* Aurora Ungu */}
            <div
            className={`absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full blur-[120px] animate-aurora-slow sm:h-[36rem] sm:w-[36rem] ${
                isDark ? 'bg-purple-600/45' : 'bg-purple-400/40'
            }`}
            />
            {/* Aurora Biru */}
            <div
            className={`absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full blur-[120px] animate-aurora-medium animation-delay-2000 sm:h-[36rem] sm:w-[36rem] ${
                isDark ? 'bg-blue-600/40' : 'bg-blue-400/35'
            }`}
            />
            {/* Aurora Merah */}
            <div
            className={`absolute top-1/2 left-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px] animate-aurora-fast animation-delay-4000 sm:h-[30rem] sm:w-[30rem] ${
                isDark ? 'bg-rose-600/35' : 'bg-rose-400/35'
            }`}
            />
        </div>

        {/* Tombol Kembali ke Beranda */}
        <Link
            href="/"
            className={`fixed top-5 left-5 z-20 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold shadow-sm backdrop-blur-md transition ${
            isDark
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200/80 bg-white/70 text-slate-700 hover:bg-white'
            }`}
        >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Beranda</span>
        </Link>

        {/* Tombol Ganti Tema Gelap / Cerah */}
        <button
            type="button"
            onClick={toggleTheme}
            aria-label="Ganti tema"
            className={`fixed top-5 right-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition ${
            isDark
                ? 'border-white/15 bg-white/10 text-amber-300 hover:bg-white/20'
                : 'border-slate-200/80 bg-white/70 text-slate-700 hover:bg-white'
            }`}
        >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Card Login */}
        <div className="relative z-10 w-full max-w-md">
            <AuthForm />
        </div>
        </main>
    );
}