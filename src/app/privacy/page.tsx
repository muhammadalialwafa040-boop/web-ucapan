import Link from "next/link";

export default function PrivacyPolicyPage() {
    return (
        <main className="min-h-screen w-full bg-gradient-to-br from-rose-100 via-purple-50 to-sky-100 px-4 py-12 text-slate-800">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/60 bg-white/50 p-8 shadow-xl backdrop-blur-xl sm:p-10">
            <div className="mb-8 flex items-center justify-between gap-4 border-b border-slate-200/70 pb-5">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Kebijakan Privasi
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                Terakhir diperbarui: 26 Desember 2026
                </p>
            </div>
            <Link
                href="/"
                className="rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-white"
            >
                ← Kembali
            </Link>
            </div>

            <div className="space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
            <section>
                <h2 className="mb-2 text-lg font-semibold text-slate-900">
                1. Informasi yang Kami Kumpulkan
                </h2>
                <p>
                Saat kamu menggunakan layanan web ucapan ini dan masuk
                menggunakan akun Google atau email, kami hanya menyimpan informasi
                dasar yang diperlukan untuk autentikasi, yaitu alamat email, nama
                tampilan (jika tersedia), serta data ucapan yang kamu buat di
                dalam aplikasi.
                </p>
            </section>

            <section>
                <h2 className="mb-2 text-lg font-semibold text-slate-900">
                2. Penggunaan Informasi
                </h2>
                <p>Informasi yang dikumpulkan hanya digunakan untuk:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Mengelola akun dan akses ke halaman dashboard pribadimu.</li>
                <li>Menyimpan dan menampilkan kartu ucapan yang kamu bagikan.</li>
                <li>Menjaga keamanan serta kelancaran operasional aplikasi.</li>
                </ul>
            </section>

            <section>
                <h2 className="mb-2 text-lg font-semibold text-slate-900">
                3. Keamanan & Penyimpanan Data
                </h2>
                <p>
                Seluruh data autentikasi dan ucapan disimpan secara aman
                menggunakan infrastruktur <strong>Supabase</strong> dan tidak
                pernah dijual, disewakan, atau dibagikan kepada pihak ketiga untuk
                keperluan iklan.
                </p>
            </section>

            <section>
                <h2 className="mb-2 text-lg font-semibold text-slate-900">
                4. Penghapusan Data & Kontak
                </h2>
                <p>
                Kamu dapat menghapus ucapan yang telah dibuat kapan saja melalui
                halaman dashboard. Jika ada pertanyaan mengenai kebijakan privasi
                ini atau ingin meminta penghapusan akun, silakan hubungi pengelola
                melalui email:{" "}
                <a
                    href="mailto:muhammadalialwafa040@gmail.com"
                    className="font-medium text-rose-600 underline hover:text-rose-700"
                >
                    muhammadalialwafa040@gmail.com
                </a>
                .
                </p>
            </section>
            </div>
        </div>
        </main>
    );
}