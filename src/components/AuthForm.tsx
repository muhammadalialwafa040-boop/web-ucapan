'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import { Loader2, Gift } from 'lucide-react';

export default function AuthForm() {
    const router = useRouter();
    const supabase = createClient();

    const [checkingSession, setCheckingSession] = useState(true);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    // Auto-redirect jika pengguna sudah punya sesi aktif
    useEffect(() => {
        const checkUser = async () => {
        const {
            data: { session },
        } = await supabase.auth.getSession();

        if (session) {
            router.replace('/dashboard');
            router.refresh();
        } else {
            setCheckingSession(false);
        }
        };

        checkUser();
    }, [router, supabase]);

    const handleGoogleLogin = async () => {
        setLoading(true);
        setErrorMessage(null);

        const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
            redirectTo: `${window.location.origin}/auth/callback`,
        },
        });

        if (error) {
        setErrorMessage(error.message || 'Gagal menghubungkan ke akun Google.');
        setLoading(false);
        }
    };

    if (checkingSession) {
        return (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200/70 bg-white/60 p-10 text-center shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-white/5">
            <Loader2 className="h-7 w-7 animate-spin text-purple-500 dark:text-purple-400" />
            <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">
            Memeriksa sesi login...
            </p>
        </div>
        );
    }

    return (
        <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full rounded-3xl border border-white/80 bg-white/65 p-8 shadow-2xl shadow-purple-200/40 backdrop-blur-2xl transition-colors duration-500 dark:border-white/15 dark:bg-white/5 dark:shadow-black/40 sm:p-10"
        >
        <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-600 via-rose-500 to-blue-500 text-white shadow-lg shadow-purple-500/30">
            <Gift className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Masuk ke Aagreats
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Masuk dengan satu klik untuk membuat & mengelola kartu ucapan interaktifmu
            </p>
        </div>

        {errorMessage && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50/90 p-3 text-center text-sm font-medium text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            {errorMessage}
            </div>
        )}

        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3.5 text-sm font-bold text-slate-800 shadow-md transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/20 dark:bg-white/95 dark:text-slate-900 dark:hover:bg-white"
        >
            {loading ? (
            <Loader2 className="h-5 w-5 animate-spin text-purple-600" />
            ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
            </svg>
            )}
            {loading ? 'Menghubungkan ke Google...' : 'Lanjutkan dengan Google'}
        </motion.button>

        <p className="mt-6 text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Dengan melanjutkan, kamu menyetujui{' '}
            <Link
            href="/privacy"
            className="font-semibold text-purple-600 underline underline-offset-2 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300"
            >
            Kebijakan Privasi
            </Link>{' '}
            kami.
        </p>
        </motion.div>
    );
}