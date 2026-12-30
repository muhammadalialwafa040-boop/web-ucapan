import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/Navbar';
import ShareButton from '@/components/ShareButton';
import { formatDate } from '@/lib/utils';
import { Greeting, GreetingTheme } from '@/types/greeting';
import Link from 'next/link';
import { Plus, Inbox, Sparkles } from 'lucide-react';
import DeleteCardButton from '@/components/DeleteCardButton';

const badgeColor: Record<GreetingTheme, string> = {
    rose: 'bg-rose-100 text-rose-600',
    ocean: 'bg-blue-100 text-blue-700',
    sunset: 'bg-orange-100 text-orange-600',
    emerald: 'bg-emerald-100 text-emerald-700',
    dark: 'bg-slate-800 text-amber-300',
    };

    export default async function DashboardPage() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    const { data: greetings } = await supabase
        .from('greetings')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

    const list = (greetings as Greeting[]) || [];

    return (
        <div className="relative min-h-screen overflow-hidden bg-[#FFF8F6]">
        {/* Latar Belakang Animated Mesh Blobs */}
        <div className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full bg-rose-200/40 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute bottom-0 -left-24 h-96 w-96 rounded-full bg-amber-200/40 blur-3xl animate-blob animation-delay-2000" />

        <div className="relative z-10">
            <Navbar userEmail={user?.email} />

            <main className="mx-auto max-w-6xl px-4 py-10">
            {/* Header Dashboard */}
            <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/80 bg-white/60 p-6 shadow-sm backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                <div>
                <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold text-rose-500">
                    <Sparkles className="h-3.5 w-3.5" />
                    Total {list.length} Kartu Ucapan
                </div>
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                    Daftar Ucapan Saya
                </h1>
                <p className="text-sm text-slate-500">
                    Kelola dan bagikan link ucapan spesialmu kepada orang terdekat.
                </p>
                </div>
                <Link
                href="/dashboard/create"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:scale-105 hover:bg-rose-500 active:scale-95"
                >
                <Plus className="h-4 w-4" />
                Buat Ucapan Baru
                </Link>
            </div>

            {list.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-rose-200/80 bg-white/60 py-20 text-center backdrop-blur-md">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-500">
                    <Inbox className="h-8 w-8" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Belum ada ucapan</h2>
                <p className="mt-1.5 max-w-sm text-sm text-slate-500">
                    Mulai buat kartu ucapan pertamamu dan kirimkan link uniknya lewat WhatsApp.
                </p>
                <Link
                    href="/dashboard/create"
                    className="mt-6 rounded-xl bg-gradient-to-r from-rose-500 to-orange-400 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-rose-200 transition hover:scale-105 active:scale-95"
                >
                    Buat Sekarang
                </Link>
                </div>
            ) : (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {list.map((item) => (
                    <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-3xl border border-white/80 bg-white/70 p-6 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-rose-100/50"
                    >
                    <div>
                        <div className="mb-3 flex items-center justify-between">
                        <span
                            className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                            badgeColor[item.theme] || badgeColor.rose
                            }`}
                        >
                            {item.theme}
                        </span>
                        <span className="text-xs font-medium text-slate-400">
                            {formatDate(item.created_at)}
                        </span>
                        </div>
                        <h3 className="line-clamp-1 text-lg font-extrabold text-slate-800">
                        {item.title}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-rose-500">
                        Untuk: {item.recipient_name}
                        </p>
                        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                        {item.message}
                        </p>
                    </div>

                        <div className="mt-5 border-t border-slate-100 pt-4">
                            <ShareButton slug={item.slug} recipientName={item.recipient_name} />
                            <DeleteCardButton cardId={item.id} />
                        </div>
                    </div>
                ))}
                </div>
            )}
            </main>
        </div>
        </div>
    );
}