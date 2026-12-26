'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Gift, Sparkles, ArrowRight, Share2, ShieldCheck, Heart } from 'lucide-react';

export default function HomePage() {
    return (
        <div className="relative min-h-screen overflow-hidden bg-[#FFF8F6]">
        {/* Latar Belakang Animated Mesh Blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-rose-300/40 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute top-40 -right-24 h-96 w-96 rounded-full bg-amber-200/50 blur-3xl animate-blob animation-delay-2000" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-96 w-96 rounded-full bg-pink-300/30 blur-3xl animate-blob animation-delay-4000" />

        {/* Navbar Glassmorphism */}
        <header className="relative z-10 mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border border-white/60 bg-white/50 px-5 py-3.5 shadow-sm backdrop-blur-md">
            <div className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight text-slate-900">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-rose-500 to-orange-400 text-white shadow-md shadow-rose-200">
                <Gift className="h-5 w-5" />
            </span>
            UcapanKu
            </div>
            <div className="flex items-center gap-3">
            <Link
                href="/login"
                className="px-3 py-2 text-sm font-semibold text-slate-700 transition hover:text-rose-500"
            >
                Masuk
            </Link>
            <Link
                href="/login"
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-105 hover:bg-rose-500 active:scale-95"
            >
                Mulai Gratis
            </Link>
            </div>
        </header>

        {/* Hero Section */}
        <main className="relative z-10 mx-auto max-w-5xl px-4 pt-16 pb-24 text-center sm:pt-24">
            <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-200/80 bg-white/70 px-4 py-1.5 text-xs font-bold text-rose-600 shadow-sm backdrop-blur-sm"
            >
            <Sparkles className="h-3.5 w-3.5" />
            Platform Kartu Ucapan Digital Kekinian
            </motion.div>

            <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl"
            >
            Kirim Pesan Spesial dengan{' '}
            <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                Sentuhan Estetik
            </span>
            </motion.h1>

            <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
            Buat kartu ucapan ulang tahun, wisuda, atau pesan manis lengkap dengan animasi & tema
            modern. Bagikan lewat satu link unik tanpa penerima perlu repot login.
            </motion.p>

            {/* Tombol CTA */}
            <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
            <Link
                href="/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-400 px-7 py-4 text-base font-bold text-white shadow-xl shadow-rose-200/70 transition hover:scale-105 active:scale-95 sm:w-auto"
            >
                Buat Ucapan Sekarang
                <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
                href="/dashboard"
                className="inline-flex w-full items-center justify-center rounded-2xl border border-white/80 bg-white/70 px-7 py-4 text-base font-bold text-slate-700 shadow-sm backdrop-blur-md transition hover:bg-white sm:w-auto"
            >
                Buka Dashboard
            </Link>
            </motion.div>

            {/* Mini Preview Kartu Melayang */}
            <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative mx-auto mt-16 max-w-md"
            >
            <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-3xl border border-white/80 bg-white/80 p-7 text-center shadow-2xl shadow-rose-100 backdrop-blur-xl"
            >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-500">
                <Heart className="h-6 w-6 fill-rose-500" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-800">Selamat Ulang Tahun! 🎉</h3>
                <p className="mt-2 text-sm text-slate-500">
                Semoga di usia yang baru selalu penuh tawa, kesehatan, dan semua impianmu segera tercapai.
                </p>
                <div className="mt-4 inline-block rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-500">
                — dari Seseorang yang Spesial
                </div>
            </motion.div>
            </motion.div>

            {/* Fitur Bento Grid */}
            <div className="mt-20 grid gap-5 text-left sm:grid-cols-3">
            {[
                {
                icon: Gift,
                title: '5+ Tema Modern',
                desc: 'Pilihan warna Rose, Ocean, Sunset, Emerald, hingga Dark Gold dengan live preview instan.',
                },
                {
                icon: Share2,
                title: 'Kirim Sekali Klik',
                desc: 'Otomatis membuat link unik yang siap disalin atau langsung dikirim ke WhatsApp.',
                },
                {
                icon: ShieldCheck,
                title: 'Privat & Praktis',
                desc: 'Semua ucapan tersimpan rapi di akunmu, penerima cukup klik link tanpa perlu login.',
                },
            ].map((item, idx) => (
                <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-3xl border border-white/80 bg-white/60 p-6 shadow-sm backdrop-blur-md transition hover:bg-white/90 hover:shadow-lg"
                >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-rose-100 to-orange-100 text-rose-500">
                    <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </motion.div>
            ))}
            </div>
        </main>
        </div>
    );
    }