'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { generateSlug } from '@/lib/utils';
import { GreetingTheme } from '@/types/greeting';
import GreetingCard from './GreetingCard';
import { Loader2, Save } from 'lucide-react';

const themeOptions: {
    value: GreetingTheme;
    label: string;
    dot: string;
    active: string;
    }[] = [
    {
        value: 'rose',
        label: 'Rose Aurora',
        dot: 'bg-gradient-to-tr from-rose-500 to-purple-500',
        active:
        'border-rose-500/80 bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-md shadow-rose-500/25',
    },
    {
        value: 'ocean',
        label: 'Ocean Aurora',
        dot: 'bg-gradient-to-tr from-blue-500 to-cyan-400',
        active:
        'border-blue-500/80 bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md shadow-blue-500/25',
    },
    {
        value: 'sunset',
        label: 'Sunset Aurora',
        dot: 'bg-gradient-to-tr from-orange-500 to-rose-400',
        active:
        'border-orange-500/80 bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md shadow-orange-500/25',
    },
    {
        value: 'emerald',
        label: 'Emerald Aurora',
        dot: 'bg-gradient-to-tr from-emerald-500 to-teal-400',
        active:
        'border-emerald-500/80 bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/25',
    },
    {
        value: 'dark',
        label: 'Dark Gold',
        dot: 'bg-gradient-to-tr from-purple-700 to-amber-400',
        active:
        'border-amber-500/70 bg-gradient-to-r from-slate-900 via-indigo-950 to-amber-600 text-amber-200 shadow-md shadow-amber-500/20',
    },
    ];

    export default function GreetingForm() {
    const router = useRouter();
    const supabase = createClient();

    const [title, setTitle] = useState('Selamat Ulang Tahun! 🎉');
    const [recipientName, setRecipientName] = useState('');
    const [senderName, setSenderName] = useState('');
    const [message, setMessage] = useState('');
    const [theme, setTheme] = useState<GreetingTheme>('rose');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) throw new Error('Kamu harus login terlebih dahulu.');

        const slug = generateSlug(recipientName);

        const { error: insertError } = await supabase.from('greetings').insert({
            user_id: user.id,
            slug,
            title,
            recipient_name: recipientName,
            sender_name: senderName || null,
            message,
            theme,
        });

        if (insertError) throw insertError;

        router.push('/dashboard');
        router.refresh();
        } catch (err: any) {
        setError(err.message || 'Gagal menyimpan ucapan.');
        } finally {
        setLoading(false);
        }
    };

    return (
        <div className="grid items-start gap-8 lg:grid-cols-2">
        {/* Kolom Kiri: Form Input */}
        <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-xl backdrop-blur-xl transition-colors duration-300 dark:border-white/15 dark:bg-white/5 sm:p-8"
        >
            <h1 className="font-serif text-2xl font-bold italic text-slate-900 dark:text-white">
            Rancang Kartu Ucapan
            </h1>

            {error && (
            <div className="rounded-xl border border-red-200 bg-red-50/90 p-3 text-sm text-red-600 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300">
                {error}
            </div>
            )}

            <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Judul Ucapan
            </label>
            <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Misal: Selamat Wisuda!"
                className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-white/15 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-400"
            />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
            <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Nama Penerima
                </label>
                <input
                type="text"
                required
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Misal: Siti Rahma"
                className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-white/15 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-400"
                />
            </div>
            <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Nama Pengirim{' '}
                <span className="text-slate-400 dark:text-slate-400">(opsional)</span>
                </label>
                <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Misal: Ali"
                className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-white/15 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-400"
                />
            </div>
            </div>

            <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Isi Pesan
            </label>
            <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis pesan ucapanmu di sini..."
                className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 dark:border-white/15 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-400"
            />
            </div>

            <div>
            <label className="mb-2.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Pilih Tema Warna Aurora
            </label>
            <div className="flex flex-wrap gap-2.5">
                {themeOptions.map((opt) => {
                const isSelected = theme === opt.value;
                return (
                    <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTheme(opt.value)}
                    className={`flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                        isSelected
                        ? opt.active
                        : 'border-slate-200 bg-white/80 text-slate-700 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20'
                    }`}
                    >
                    <span className={`h-3 w-3 rounded-full shadow-sm ${opt.dot}`} />
                    {opt.label}
                    </button>
                );
                })}
            </div>
            </div>

            <button
            type="submit"
            disabled={loading}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-orange-400 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition hover:opacity-95 disabled:opacity-60"
            >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Simpan &amp; Buat Link Ucapan
            </button>
        </form>

        {/* Kolom Kanan: Live Preview */}
        <div className="sticky top-24">
            <p className="mb-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
            Pratinjau Langsung
            </p>
            <GreetingCard
            title={title}
            recipientName={recipientName}
            senderName={senderName}
            message={message}
            theme={theme}
            />
        </div>
        </div>
    );
}