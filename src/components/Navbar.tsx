'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Gift, LogOut, Plus } from 'lucide-react';

export default function Navbar({ userEmail }: { userEmail?: string }) {
    const router = useRouter();
    const supabase = createClient();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/login');
        router.refresh();
    };

    return (
        <div className="sticky top-0 z-50 px-4 pt-4">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/70 bg-white/65 px-5 py-3 shadow-sm backdrop-blur-md">
            <Link
            href="/dashboard"
            className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-slate-900"
            >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-rose-500 to-orange-400 text-white shadow-md shadow-rose-200">
                <Gift className="h-5 w-5" />
            </span>
            UcapanKu
            </Link>

            <div className="flex items-center gap-3">
            {userEmail && (
                <span className="hidden rounded-full bg-slate-100/80 px-3 py-1 text-xs font-medium text-slate-600 sm:inline">
                {userEmail}
                </span>
            )}
            <Link
                href="/dashboard/create"
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-orange-400 px-3.5 py-2 text-sm font-bold text-white shadow-md shadow-rose-200/70 transition hover:scale-105 active:scale-95"
            >
                <Plus className="h-4 w-4" />
                Buat Ucapan
            </Link>
            <button
                onClick={handleLogout}
                title="Keluar"
                className="flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Keluar</span>
            </button>
            </div>
        </nav>
        </div>
    );
}