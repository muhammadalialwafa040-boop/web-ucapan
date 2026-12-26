/**
 * Membuat slug URL unik dari nama penerima
 * Contoh: "Budi Santoso" -> "budi-santoso-x7k2"
 */
export function generateSlug(name: string): string {
const cleanName = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // hapus karakter spesial/emoji
    .replace(/\s+/g, '-')         // ganti spasi dengan tanda strip
    .slice(0, 30);                // batasi panjang maksimal

const randomCode = Math.random().toString(36).substring(2, 6);
return `${cleanName || 'ucapan'}-${randomCode}`;
}

/**
 * Mengubah format timestamp database menjadi tanggal Indonesia
 * Contoh: "26 Desember 2026"
 */
export function formatDate(dateString: string): string {
return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
});
}

/**
 * Membuat URL intent WhatsApp siap kirim
 */
export function getWhatsAppShareUrl(recipientName: string, url: string): string {
const text = `Halo ${recipientName}, ada pesan ucapan spesial untukmu! ✨\n\nBuka di sini ya:\n${url}`;
return `https://wa.me/?text=${encodeURIComponent(text)}`;
}