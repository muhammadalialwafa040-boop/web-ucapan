'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Gift, Plus, LogOut, Moon, Sun } from 'lucide-react';

interface NavbarProps {
    userEmail?: string;
    }

    export default function Navbar({ userEmail }: NavbarProps) {
    const router = useRouter();
    const supabase = createClient();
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
        // Memicu event agar AuroraBackground di halaman yang sama ikut berubah
        window.dispatchEvent(new Event('theme-change'));
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/');
        router.refresh();
    };

    return (
        <div className="px-4 pt-6 sm:px-6">
        <header className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-slate-200/80 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:border-white/15 dark:bg-white/5 sm:px-6">
            <Link
            href="/dashboard"
            className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-xl"
            >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-rose-500 to-orange-400 text-white shadow-md shadow-rose-500/25">
                <Gift className="h-5 w-5" />
            </span>
            UcapanKu
            </Link>

            <div className="flex items-center gap-2 sm:gap-3">
            {userEmail && (
                <span className="hidden text-xs font-medium text-slate-600 dark:text-slate-300 md:inline">
                {userEmail}
                </span>
            )}

            <Link
                href="/dashboard/create"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-orange-400 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-rose-500/25 transition hover:opacity-95 sm:text-sm"
            >
                <Plus className="h-4 w-4" />
                Buat Ucapan
            </Link>

            <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20 sm:text-sm"
            >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Keluar</span>
            </button>

            {/* Tombol Ganti Tema */}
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
        </div>
    );
}