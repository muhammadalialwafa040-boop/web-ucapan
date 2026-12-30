'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Trash2, Loader2 } from 'lucide-react';

interface DeleteCardButtonProps {
    cardId: string;
    tableName?: string; // Ubah default sesuai nama tabel Supabase kamu
    }

    export default function DeleteCardButton({
    cardId,
    tableName = 'greetings',
    }: DeleteCardButtonProps) {
    const router = useRouter();
    const supabase = createClient();
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        const confirmDelete = window.confirm(
        'Yakin ingin menghapus surat ini? Surat yang sudah dihapus tidak dapat dikembalikan.'
        );
        if (!confirmDelete) return;

        setLoading(true);
        try {
        const { error } = await supabase
            .from(tableName)
            .delete()
            .eq('id', cardId);

        if (error) throw error;

        // Refresh data server component di dashboard
        router.refresh();
        } catch (err: any) {
        alert(err.message || 'Gagal menghapus surat. Pastikan izin RLS DELETE sudah aktif.');
        } finally {
        setLoading(false);
        }
    };

    return (
        <button
        type="button"
        onClick={handleDelete}
        disabled={loading}
        title="Hapus surat"
        className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50/80 p-2 text-red-600 transition hover:bg-red-100 disabled:opacity-50 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
        >
        {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
            <Trash2 className="h-4 w-4" />
        )}
        </button>
    );
}