'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { generateSlug } from '@/lib/utils';
import { GreetingTheme } from '@/types/greeting';
import GreetingCard from './GreetingCard';
import { Loader2, Save } from 'lucide-react';

const themeOptions: { value: GreetingTheme; label: string; color: string }[] = [
    { value: 'rose', label: 'Rose', color: 'bg-rose-400' },
    { value: 'ocean', label: 'Ocean', color: 'bg-blue-500' },
    { value: 'sunset', label: 'Sunset', color: 'bg-orange-400' },
    { value: 'emerald', label: 'Emerald', color: 'bg-emerald-500' },
    { value: 'dark', label: 'Dark Gold', color: 'bg-slate-800' },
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
        <div className="grid gap-8 lg:grid-cols-2 items-start">
        {/* Kolom Kiri: Form Input */}
        <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
            <h1 className="text-xl font-bold text-slate-800">Rancang Kartu Ucapan</h1>

            {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {error}
            </div>
            )}

            <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Judul Ucapan</label>
            <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Misal: Selamat Wisuda!"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-200"
            />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Nama Penerima</label>
                <input
                type="text"
                required
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Misal: Siti Rahma"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-200"
                />
            </div>
            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                Nama Pengirim <span className="text-slate-400">(opsional)</span>
                </label>
                <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Misal: Ali"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-200"
                />
            </div>
            </div>

            <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Isi Pesan</label>
            <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tulis pesan ucapanmu di sini..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-200"
            />
            </div>

            <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Pilih Tema Warna</label>
            <div className="flex flex-wrap gap-2">
                {themeOptions.map((opt) => (
                <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTheme(opt.value)}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    theme === opt.value
                        ? 'border-slate-800 bg-slate-800 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                >
                    <span className={`h-3 w-3 rounded-full ${opt.color}`} />
                    {opt.label}
                </button>
                ))}
            </div>
            </div>

            <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-rose-500 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-600 disabled:opacity-60"
            >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Simpan & Buat Link Ucapan
            </button>
        </form>

        {/* Kolom Kanan: Live Preview */}
        <div className="sticky top-24">
            <p className="mb-3 text-sm font-semibold text-slate-500">Pratinjau Langsung</p>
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