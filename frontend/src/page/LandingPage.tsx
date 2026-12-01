import { useState } from "react";
import { Link } from "react-router-dom";

interface InfoItem {
    kategori: string;
    judul: string;
    ringkasan: string;
}

const INFORMASI_UTAMA: InfoItem[] = [
    {
        kategori: "Profil & Akademik",
        judul: "Visi, Misi & Kurikulum Hukum",
        ringkasan:
            "Informasi penyelenggaraan pendidikan tinggi ilmu hukum, struktur kurikulum, serta bidang kajian hukum perdata, pidana, tata negara, dan bisnis.",
    },
    {
        kategori: "Kemahasiswaan",
        judul: "Layanan & Administrasi Perkuliahan",
        ringkasan:
            "Panduan alur administrasi akademik, bimbingan skripsi/tugas akhir, perwalian, serta ketentuan kegiatan akademik mahasiswa.",
    },
    {
        kategori: "Kegiatan & Publikasi",
        judul: "Seminar, Kajian Ilmiah & Berita Fakultas",
        ringkasan:
            "Ringkasan agenda diskusi hukum, kuliah umum, pengabdian kepada masyarakat, serta pengumuman resmi fakultas.",
    },
];

const PENGUMUMAN_RINGKAS: string[] = [
    "Kalender akademik dan jadwal perkuliahan semester berjalan dapat dipantau melalui portal resmi fakultas.",
    "Layanan administrasi dan informasi akademik tersedia bagi civitas akademika serta masyarakat umum.",
    "Pengumuman seminar, workshop hukum, dan kegiatan fakultas diperbarui secara berkala.",
];

export default function LandingPage() {
    const [menuTerbuka, setMenuTerbuka] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col selection:bg-[#800000] selection:text-white">
            {/* Top Accent Bar */}
            <div className="h-1 w-full bg-gradient-to-r from-[#5a0000] via-[#800000] to-[#a81c1c]" />

            {/* Headbar */}
            <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-4">
                    <Link to="/" className="flex items-center gap-3 shrink-0 group">
                        <div className="p-1.5 rounded-xl bg-[#800000]/5 border border-[#800000]/15 group-hover:bg-[#800000]/10 transition">
                            <img
                                src="/unpam-logo.png"
                                alt="Logo Fakultas Hukum"
                                className="h-8 w-8 sm:h-9 sm:w-9 object-contain"
                            />
                        </div>
                        <div className="leading-tight">
                            <div className="font-bold text-slate-900 text-sm sm:text-base tracking-tight group-hover:text-[#800000] transition">
                                Fakultas Hukum
                            </div>
                            <div className="text-[11px] font-medium text-[#800000]/80 hidden sm:block">
                                Portal Informasi Publik
                            </div>
                        </div>
                    </Link>

                    {/* Navigasi Desktop */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                        <a
                            href="#beranda"
                            className="relative py-1 hover:text-[#800000] transition after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[#800000] after:transition-all"
                        >
                            Beranda
                        </a>
                        <a
                            href="#informasi"
                            className="relative py-1 hover:text-[#800000] transition after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[#800000] after:transition-all"
                        >
                            Informasi
                        </a>
                        <a
                            href="#pengumuman"
                            className="relative py-1 hover:text-[#800000] transition after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[#800000] after:transition-all"
                        >
                            Pengumuman
                        </a>
                        <a
                            href="#kontak"
                            className="relative py-1 hover:text-[#800000] transition after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[#800000] after:transition-all"
                        >
                            Kontak
                        </a>
                    </nav>

                    {/* Aksi Kanan: Tombol Login ke /masuk + Menu Mobile */}
                    <div className="flex items-center gap-2.5">
                        <Link
                            to="/masuk"
                            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-lg bg-[#800000] text-white text-sm font-semibold hover:bg-[#660000] active:bg-[#4d0000] transition shadow-sm shadow-[#800000]/20"
                        >
                            <span>Login</span>
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                                />
                            </svg>
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMenuTerbuka((prev) => !prev)}
                            className="md:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-[#800000]/5 hover:text-[#800000] hover:border-[#800000]/30 transition"
                            aria-label="Buka menu navigasi"
                        >
                            {menuTerbuka ? "✕" : "☰"}
                        </button>
                    </div>
                </div>

                {/* Menu Mobile */}
                {menuTerbuka && (
                    <div className="md:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-1 text-sm font-medium text-slate-700 shadow-lg">
                        <a
                            href="#beranda"
                            onClick={() => setMenuTerbuka(false)}
                            className="block px-3 py-2 rounded-lg hover:bg-[#800000]/5 hover:text-[#800000] transition"
                        >
                            Beranda
                        </a>
                        <a
                            href="#informasi"
                            onClick={() => setMenuTerbuka(false)}
                            className="block px-3 py-2 rounded-lg hover:bg-[#800000]/5 hover:text-[#800000] transition"
                        >
                            Informasi
                        </a>
                        <a
                            href="#pengumuman"
                            onClick={() => setMenuTerbuka(false)}
                            className="block px-3 py-2 rounded-lg hover:bg-[#800000]/5 hover:text-[#800000] transition"
                        >
                            Pengumuman
                        </a>
                        <a
                            href="#kontak"
                            onClick={() => setMenuTerbuka(false)}
                            className="block px-3 py-2 rounded-lg hover:bg-[#800000]/5 hover:text-[#800000] transition"
                        >
                            Kontak
                        </a>
                    </div>
                )}
            </header>

            {/* Konten Utama */}
            <main className="flex-1">
                {/* Hero Banner */}
                <section
                    id="beranda"
                    className="relative overflow-hidden bg-gradient-to-br from-[#520000] via-[#800000] to-[#3d0000] text-white"
                >
                    {/* Dekorasi Latar Halus */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-10"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle at 20% 20%, #ffffff 1px, transparent 1px)",
                            backgroundSize: "28px 28px",
                        }}
                    />

                    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-20 md:pt-20 md:pb-24 grid md:grid-cols-12 gap-10 items-center">
                        <div className="md:col-span-7 space-y-5">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/10 text-amber-100 border border-white/20 backdrop-blur-xs">
                                <span className="h-2 w-2 rounded-full bg-amber-300 animate-pulse" />
                                Sistem Informasi & Layanan Fakultas Hukum
                            </div>

                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.15]">
                                Pusat Informasi Akademik & Profil Fakultas Hukum
                            </h1>

                            <p className="text-red-100/90 text-base sm:text-lg leading-relaxed max-w-2xl">
                                Halaman informasi resmi yang menyajikan profil fakultas, layanan akademik, agenda kegiatan, serta pengumuman penting bagi mahasiswa, dosen, dan pengunjung.
                            </p>

                            <div className="pt-2 flex flex-wrap items-center gap-3.5">
                                <a
                                    href="#informasi"
                                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#800000] text-sm font-bold hover:bg-red-50 transition shadow-md"
                                >
                                    <span>Jelajahi Informasi</span>
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </a>

                                <Link
                                    to="/masuk"
                                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/35 bg-white/10 text-white text-sm font-semibold hover:bg-white/20 backdrop-blur-xs transition"
                                >
                                    Masuk ke Akun
                                </Link>
                            </div>
                        </div>

                        {/* Kartu Ringkasan Cepat */}
                        <div id="pengumuman" className="md:col-span-5">
                            <div className="rounded-2xl bg-white text-slate-800 border border-white/20 p-6 shadow-xl">
                                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                                    <div className="flex items-center gap-2">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#800000]/10 text-[#800000]">
                                            <svg
                                                className="w-4 h-4"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                                                />
                                            </svg>
                                        </span>
                                        <h2 className="font-bold text-slate-900 text-base">
                                            Informasi & Pengumuman
                                        </h2>
                                    </div>
                                    <span className="text-xs font-semibold text-[#800000] bg-[#800000]/10 px-2.5 py-0.5 rounded-full">
                                        Terkini
                                    </span>
                                </div>

                                <ul className="space-y-3 text-sm text-slate-600">
                                    {PENGUMUMAN_RINGKAS.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/70 hover:border-[#800000]/30 transition leading-relaxed"
                                        >
                                            <span className="mt-1.5 h-2 w-2 rounded-full bg-[#800000] shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Baris Ringkasan Singkat */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white rounded-2xl border border-slate-200/90 border-t-4 border-t-[#800000] p-5 shadow-sm hover:shadow-md transition">
                            <div className="flex items-center justify-between">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#800000]">
                                    Program Studi
                                </div>
                                <span className="p-2 rounded-lg bg-[#800000]/10 text-[#800000]">
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M12 14l9-5-9-5-9 5 9 5z"
                                        />
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                                        />
                                    </svg>
                                </span>
                            </div>
                            <div className="text-xl font-bold text-slate-900 mt-2">
                                Ilmu Hukum (S1)
                            </div>
                            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                                Pembelajaran teori dan praktik hukum terpadu.
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200/90 border-t-4 border-t-[#800000] p-5 shadow-sm hover:shadow-md transition">
                            <div className="flex items-center justify-between">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#800000]">
                                    Layanan Publik
                                </div>
                                <span className="p-2 rounded-lg bg-[#800000]/10 text-[#800000]">
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                                        />
                                    </svg>
                                </span>
                            </div>
                            <div className="text-xl font-bold text-slate-900 mt-2">
                                Informasi Terbuka
                            </div>
                            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                                Dapat diakses langsung tanpa perlu login terlebih dahulu.
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200/90 border-t-4 border-t-[#800000] p-5 shadow-sm hover:shadow-md transition">
                            <div className="flex items-center justify-between">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#800000]">
                                    Akses Internal
                                </div>
                                <span className="p-2 rounded-lg bg-[#800000]/10 text-[#800000]">
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                        />
                                    </svg>
                                </span>
                            </div>
                            <div className="text-xl font-bold text-slate-900 mt-2">
                                Portal Pengguna
                            </div>
                            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                                Gunakan menu Login di atas untuk masuk ke halaman{" "}
                                <code className="px-1.5 py-0.5 rounded bg-slate-100 text-[#800000] font-semibold">
                                    /masuk
                                </code>
                                .
                            </p>
                        </div>
                    </div>
                </section>

                {/* Daftar Informasi Utama */}
                <section id="informasi" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-[#800000]">
                                Direktori Layanan
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                                Informasi Fakultas Hukum
                            </h2>
                            <p className="text-slate-600 text-sm sm:text-base mt-1.5 max-w-2xl">
                                Rangkuman informasi utama yang ditampilkan pada halaman depan.
                            </p>
                        </div>
                        <div className="h-1 w-20 rounded-full bg-[#800000] hidden sm:block" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {INFORMASI_UTAMA.map((info, idx) => (
                            <article
                                key={info.judul}
                                className="group bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-[#800000]/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-4">
                                        <span className="inline-block text-xs font-semibold text-[#800000] bg-[#800000]/10 border border-[#800000]/20 px-3 py-1 rounded-full">
                                            {info.kategori}
                                        </span>
                                        <span className="text-xs font-bold text-slate-300 group-hover:text-[#800000]/60 transition">
                                            0{idx + 1}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#800000] transition mb-2.5">
                                        {info.judul}
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {info.ringkasan}
                                    </p>
                                </div>

                                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-400 group-hover:text-[#800000] transition">
                                    <span>Informasi Resmi Fakultas</span>
                                    <span>→</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer
                id="kontak"
                className="bg-gradient-to-r from-[#3a0000] via-[#520000] to-[#3a0000] text-red-100/80 border-t-4 border-[#800000]"
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
                    <div className="flex items-center gap-3">
                        <img
                            src="/unpam-logo.png"
                            alt="Logo Fakultas Hukum"
                            className="h-8 w-8 object-contain brightness-110"
                        />
                        <div>
                            <div className="font-bold text-white">Fakultas Hukum</div>
                            <p className="text-red-200/75 text-xs mt-0.5">
                                Informasi akademik & layanan fakultas.
                            </p>
                        </div>
                    </div>
                    <div className="text-xs text-red-200/75">
                        © {new Date().getFullYear()} Fakultas Hukum. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}