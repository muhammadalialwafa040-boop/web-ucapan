import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/Navbar';
import GreetingForm from '@/components/GreetingForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function CreateGreetingPage() {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    return (
        <div className="min-h-screen bg-slate-50">
        <Navbar userEmail={user?.email} />
        <main className="mx-auto max-w-6xl px-4 py-8">
            <Link
            href="/dashboard"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Dashboard
            </Link>
            <GreetingForm />
        </main>
        </div>
    );
}