import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/Navbar';
import GreetingForm from '@/components/GreetingForm';
import AuroraBackground from '@/components/AuroraBackground';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function CreateGreetingPage() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    return (
        <AuroraBackground showThemeToggle={false}>
        <Navbar userEmail={user?.email} />
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <Link
            href="/dashboard"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Dashboard
            </Link>
            <GreetingForm />
        </main>
        </AuroraBackground>
    );
}