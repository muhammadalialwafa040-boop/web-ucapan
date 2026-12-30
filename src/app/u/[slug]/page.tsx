import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import GreetingCard from '@/components/GreetingCard';
import EnvelopeOpening from '@/components/EnvelopeOpening';
import AuroraBackground from '@/components/AuroraBackground';
import { Greeting } from '@/types/greeting';
import { Metadata } from 'next';
import { Gift } from 'lucide-react';

interface PageProps {
    params: Promise<{ slug: string }>;
    }

    // Mengatur judul tab browser & pratinjau link saat dikirim ke WhatsApp
    export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const supabase = await createClient();

    const { data } = await supabase
        .from('greetings')
        .select('title, recipient_name')
        .eq('slug', slug)
        .single();

    if (!data) {
        return {
        title: 'Ucapan Tidak Ditemukan | UcapanKu',
        };
    }

    return {
        title: `${data.title} — Untuk ${data.recipient_name}`,
        description: `Ada pesan ucapan spesial untuk ${data.recipient_name}. Buka sekarang untuk membacanya!`,
    };
    }

    export default async function PublicGreetingPage({ params }: PageProps) {
    const { slug } = await params;
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('greetings')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error || !data) {
        notFound();
    }

    const greeting = data as Greeting;

    return (
        <AuroraBackground>
        <EnvelopeOpening
            recipientName={greeting.recipient_name}
            title={greeting.title}
        >
            <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8">
            <div className="w-full max-w-2xl">
                <GreetingCard
                title={greeting.title}
                recipientName={greeting.recipient_name}
                senderName={greeting.sender_name}
                message={greeting.message}
                theme={greeting.theme}
                />

                <div className="mt-8 text-center">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm backdrop-blur-md transition hover:bg-white hover:text-slate-900 dark:border-white/15 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20"
                >
                    <Gift className="h-4 w-4 text-rose-500" />
                    Buat kartu ucapan versimu sendiri
                </Link>
                </div>
            </div>
            </main>
        </EnvelopeOpening>
        </AuroraBackground>
    );
}