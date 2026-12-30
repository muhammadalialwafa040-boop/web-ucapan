import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800'],
    variable: '--font-sans',
    });

    const playfair = Playfair_Display({
    subsets: ['latin'],
    weight: ['600', '700', '800'],
    style: ['normal', 'italic'],
    variable: '--font-playfair',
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
        <html lang="id" className={`${plusJakartaSans.variable} ${playfair.variable}`}>
        <body className={`${plusJakartaSans.className} antialiased text-slate-800`}>
            {children}
        </body>
        </html>
    );
}