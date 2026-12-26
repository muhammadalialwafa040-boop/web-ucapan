import AuthForm from '@/components/AuthForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function LoginPage() {
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FFF8F6] p-4">
        {/* Latar Belakang Animated Mesh Blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-rose-300/40 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-amber-200/50 blur-3xl animate-blob animation-delay-2000" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-200/30 blur-3xl animate-blob animation-delay-4000" />

        {/* Tombol Kembali ke Beranda */}
        <Link
            href="/"
            className="absolute top-6 left-6 z-10 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md transition hover:bg-white"
        >
            <ArrowLeft className="h-4 w-4" />
            Beranda
        </Link>

        <div className="relative z-10 w-full max-w-md">
            <AuthForm />
        </div>
        </main>
    );
}