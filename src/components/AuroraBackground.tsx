'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

interface AuroraBackgroundProps {
    children: React.ReactNode;
    showThemeToggle?: boolean;
    isDark?: boolean;
    onToggleTheme?: () => void;
    }

    export default function AuroraBackground({
    children,
    showThemeToggle = true,
    isDark: controlledDark,
    onToggleTheme,
    }: AuroraBackgroundProps) {
    const [internalDark, setInternalDark] = useState(true);
    const isDark = controlledDark !== undefined ? controlledDark : internalDark;

    useEffect(() => {
        if (controlledDark !== undefined) return;

        const syncTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            setInternalDark(false);
            document.documentElement.classList.remove('dark');
        } else {
            setInternalDark(true);
            document.documentElement.classList.add('dark');
        }
        };

        syncTheme();
        window.addEventListener('theme-change', syncTheme);
        return () => window.removeEventListener('theme-change', syncTheme);
    }, [controlledDark]);

    const handleToggle = () => {
        if (onToggleTheme) {
        onToggleTheme();
        return;
        }
        const nextDark = !internalDark;
        setInternalDark(nextDark);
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
        <div
        className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-500 ${
            isDark ? 'dark bg-[#07070b] text-white' : 'bg-[#f8f9fc] text-slate-900'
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

        {/* Tombol Ganti Tema (Opsional) */}
        {showThemeToggle && (
            <button
            type="button"
            onClick={handleToggle}
            aria-label="Ganti tema"
            className={`fixed top-5 right-5 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition ${
                isDark
                ? 'border-white/15 bg-white/10 text-amber-300 hover:bg-white/20'
                : 'border-slate-200/80 bg-white/70 text-slate-700 hover:bg-white'
            }`}
            >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
        )}

        {/* Konten Utama Halaman */}
        <div className="relative z-10">{children}</div>
        </div>
    );
}