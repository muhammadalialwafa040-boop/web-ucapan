import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/Navbar';
import ShareButton from '@/components/ShareButton';
import DeleteCardButton from '@/components/DeleteCardButton';
import AuroraBackground from '@/components/AuroraBackground';
import { formatDate } from '@/lib/utils';
import { Greeting, GreetingTheme } from '@/types/greeting';
import Link from 'next/link';
import { Plus, Inbox, Sparkles } from 'lucide-react';

const badgeColor: Record<GreetingTheme, string> = {
    rose: 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300',
    ocean: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
    sunset: 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-300',
    emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    dark: 'bg-slate-800 text-amber-300 dark:bg-amber-500/20 dark:text-amber-300',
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
        <AuroraBackground showThemeToggle={false}>
        <Navbar userEmail={user?.email} />

        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            {/* Header Dashboard */}
            <div className="mb-8 flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:border-white/15 dark:bg-white/5 sm:flex-row sm:items-center sm:p-8">
            <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-300">
                <Sparkles className="h-3.5 w-3.5" />
                Total {list.length} Kartu Ucapan
                </span>
                <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Daftar Ucapan Saya
                </h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Kelola dan bagikan link ucapan spesialmu kepada orang terdekat.
                </p>
            </div>

            <Link
                href="/dashboard/create"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-400 px-5 py-3 text-sm font-bold text-white shadow-md shadow-rose-500/25 transition hover:opacity-95"
            >
                <Plus className="h-4 w-4" />
                Buat Ucapan Baru
            </Link>
            </div>

            {/* Empty State */}
            {list.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/60 px-6 py-20 text-center backdrop-blur-xl transition-colors duration-300 dark:border-white/20 dark:bg-white/5">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-500 dark:bg-rose-500/20 dark:text-rose-300">
                <Inbox className="h-7 w-7" />
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Belum ada ucapan
                </h2>
                <p className="mt-1.5 max-w-sm text-sm text-slate-600 dark:text-slate-300">
                Mulai buat kartu ucapan pertamamu dan kirimkan link uniknya lewat WhatsApp.
                </p>
                <Link
                href="/dashboard/create"
                className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-rose-500 to-orange-400 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-rose-500/25 transition hover:opacity-95"
                >
                Buat Sekarang
                </Link>
            </div>
            ) : (
            /* Grid Daftar Ucapan */
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((item) => (
                <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/15 dark:bg-white/5"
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
                    <h3 className="line-clamp-1 text-lg font-extrabold text-slate-900 dark:text-white">
                        {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-rose-500 dark:text-rose-400">
                        Untuk: {item.recipient_name}
                    </p>
                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.message}
                    </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-4 dark:border-white/10">
                    <ShareButton slug={item.slug} recipientName={item.recipient_name} />
                    <DeleteCardButton cardId={item.id} />
                    </div>
                </div>
                ))}
            </div>
            )}
        </main>
        </AuroraBackground>
    );
}