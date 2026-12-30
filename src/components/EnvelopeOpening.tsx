'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, Sparkles } from 'lucide-react';

interface EnvelopeOpeningProps {
    recipientName: string;
    title?: string;
    children: React.ReactNode;
    }

    export default function EnvelopeOpening({
    recipientName,
    title = 'Ada pesan spesial untukmu!',
    children,
    }: EnvelopeOpeningProps) {
    const [isOpened, setIsOpened] = useState(false);

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden p-4">
        <AnimatePresence mode="wait">
            {!isOpened ? (
            <motion.div
                key="envelope-screen"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.08, y: -30 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="flex w-full max-w-md flex-col items-center text-center"
            >
                {/* Teks Pengantar */}
                <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
                >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-purple-200 backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                    Untuk: {recipientName}
                </span>
                <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {title}
                </h1>
                <p className="mt-2 text-sm text-slate-300">
                    Ketuk amplop di bawah ini untuk membuka surat
                </p>
                </motion.div>

                {/* Animasi Amplop Interaktif */}
                <motion.button
                type="button"
                onClick={() => setIsOpened(true)}
                whileHover={{ scale: 1.05, y: -6 }}
                whileTap={{ scale: 0.96 }}
                className="group relative flex h-56 w-80 cursor-pointer items-center justify-center rounded-3xl border border-white/25 bg-gradient-to-br from-rose-500/80 via-purple-600/80 to-indigo-600/80 shadow-2xl shadow-purple-900/50 backdrop-blur-xl transition-all sm:h-64 sm:w-96"
                >
                {/* Tutup Amplop (Segitiga Atas) */}
                <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-1/2 origin-top rounded-t-3xl bg-white/20 transition-transform duration-500 group-hover:rotate-x-12"
                    style={{
                    clipPath: 'polygon(0 0, 50% 85%, 100% 0)',
                    }}
                />

                {/* Segel Tengah */}
                <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/60 bg-white text-rose-500 shadow-lg"
                >
                    <MailOpen className="h-7 w-7" />
                </motion.div>

                {/* Label Bawah */}
                <span className="absolute bottom-5 text-xs font-bold tracking-widest text-white/90 uppercase">
                    Buka Surat
                </span>
                </motion.button>
            </motion.div>
            ) : (
            <motion.div
                key="card-content"
                initial={{ opacity: 0, scale: 0.92, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="w-full"
            >
                {children}
            </motion.div>
            )}
        </AnimatePresence>
        </div>
    );
}