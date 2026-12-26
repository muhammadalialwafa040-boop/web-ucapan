import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800'],
    });

    export const metadata: Metadata = {
    title: 'UcapanKu — Buat & Kirim Ucapan Digital',
    description: 'Platform untuk membuat dan mengirim kartu ucapan spesial dengan link unik.',
    };

    export default function RootLayout({
    children,
    }: {
    children: React.ReactNode;
    }) {
    return (
        <html lang="id">
        <body className={`${plusJakartaSans.className} antialiased text-slate-800`}>
            {children}
        </body>
        </html>
    );
}