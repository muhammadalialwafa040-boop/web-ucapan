'use client';

import { useState } from 'react';
import { getWhatsAppShareUrl } from '@/lib/utils';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import Link from 'next/link';

interface ShareButtonProps {
    slug: string;
    recipientName: string;
    }

    export default function ShareButton({ slug, recipientName }: ShareButtonProps) {
    const [copied, setCopied] = useState(false);

    const getFullUrl = () => {
        if (typeof window !== 'undefined') {
        return `${window.location.origin}/u/${slug}`;
        }
        return `/u/${slug}`;
    };

    const handleCopy = async () => {
        const url = getFullUrl();
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleWhatsApp = () => {
        const url = getFullUrl();
        window.open(getWhatsAppShareUrl(recipientName, url), '_blank');
    };

    return (
        <div className="flex flex-wrap items-center gap-2">
        <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
        >
            {copied ? (
            <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Tersalin!
            </>
            ) : (
            <>
                <Copy className="h-3.5 w-3.5" />
                Salin Link
            </>
            )}
        </button>

        <button
            type="button"
            onClick={handleWhatsApp}
            className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-600"
        >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
        </button>

        <Link
            href={`/u/${slug}`}
            target="_blank"
            className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
            title="Lihat halaman penerima"
        >
            <ExternalLink className="h-3.5 w-3.5" />
        </Link>
        </div>
    );
}