import { Target } from "lucide-react";

export type BadgeStyle = "none" | "gold" | "sky";

export interface BarisKomponenPenilaian {
    id: string;
    komponen: string;
    cbl: string;
    pjbl: string;
    cpjbl: string;
    cbl_badge?: BadgeStyle;
    pjbl_badge?: BadgeStyle;
    cpjbl_badge?: BadgeStyle;
}

export interface DataKomponenPenilaian {
    judul_banner: string;
    kolom_komponen: string;
    kolom_cbl: string;
    kolom_pjbl: string;
    kolom_cpjbl: string;
    baris: BarisKomponenPenilaian[];
    label_total: string;
    total_cbl: string;
    total_pjbl: string;
    total_cpjbl: string;
    catatan_bawah: string;
}

export const DEFAULT_KOMPONEN_PENILAIAN: DataKomponenPenilaian = {
    judul_banner: "KOMPONEN PENILAIAN CBL, PjBL, DAN CPjBL",
    kolom_komponen: "Komponen Penilaian",
    kolom_cbl: "CBL",
    kolom_pjbl: "PjBL",
    kolom_cpjbl: "CPjBL",
    baris: [
        {
            id: "row-1",
            komponen: "Kuis",
            cbl: "5%",
            pjbl: "5%",
            cpjbl: "5%",
            cbl_badge: "none",
            pjbl_badge: "none",
            cpjbl_badge: "none",
        },
        {
            id: "row-2",
            komponen: "Aktivitas Partisipatif",
            cbl: "50%",
            pjbl: "—",
            cpjbl: "20% (Fase 1)",
            cbl_badge: "gold",
            pjbl_badge: "none",
            cpjbl_badge: "sky",
        },
        {
            id: "row-3",
            komponen: "Hasil Proyek",
            cbl: "—",
            pjbl: "50%",
            cpjbl: "30% (Fase 2–3)",
            cbl_badge: "none",
            pjbl_badge: "gold",
            cpjbl_badge: "sky",
        },
        {
            id: "row-4",
            komponen: "UTS",
            cbl: "20%",
            pjbl: "20%",
            cpjbl: "20%",
            cbl_badge: "none",
            pjbl_badge: "none",
            cpjbl_badge: "none",
        },
        {
            id: "row-5",
            komponen: "UAS",
            cbl: "25%",
            pjbl: "25%",
            cpjbl: "25%",
            cbl_badge: "none",
            pjbl_badge: "none",
            cpjbl_badge: "none",
        },
    ],
    label_total: "TOTAL",
    total_cbl: "100%",
    total_pjbl: "100%",
    total_cpjbl: "100%",
    catatan_bawah:
        "CBL menilai proses analisis kasus; PjBL menilai hasil proyek; CPjBL menilai keduanya secara terintegrasi.",
};

function renderNilaiSel(nilai: string, badge?: BadgeStyle) {
    const teks = nilai.trim() || "—";
    if (badge === "gold") {
        return (
            <span className="inline-flex min-w-[84px] sm:min-w-[104px] items-center justify-center rounded-full bg-gradient-to-b from-[#fde047] to-[#eab308] px-4 py-1 text-base sm:text-xl font-extrabold text-[#1e1b4b] shadow-sm">
                {teks}
            </span>
        );
    }
    if (badge === "sky") {
        return (
            <span className="inline-flex items-center justify-center rounded-full border border-[#7dd3fc] bg-gradient-to-b from-[#e0f2fe] to-[#bae6fd] px-3.5 py-1 text-xs sm:text-base font-extrabold text-[#1e1b4b] shadow-xs">
                {teks}
            </span>
        );
    }
    return <span className="font-bold text-[#1e1b4b]">{teks}</span>;
}

export default function TabelKomponenPenilaian({
    data,
}: {
    data: DataKomponenPenilaian;
}) {
    return (
        <div
            className="mt-8 rounded-2xl border border-[#e5dec9] bg-gradient-to-b from-[#fffdf5] via-[#faf4e4] to-[#fffdf5] p-4 sm:p-7 shadow-md"
            style={{ fontFamily: "'Geist', Arial, Helvetica, sans-serif" }}
        >
            {/* Banner Judul Ungu Berbingkai Emas */}
            <div className="mx-auto mb-6 max-w-4xl rounded-full border-[3px] border-[#eab308] bg-gradient-to-r from-[#2e1a64] via-[#46268c] to-[#2e1a64] px-5 py-2.5 text-center shadow-md">
                <h2 className="text-sm sm:text-xl md:text-2xl font-extrabold uppercase tracking-wide text-white">
                    {data.judul_banner || DEFAULT_KOMPONEN_PENILAIAN.judul_banner}
                </h2>
            </div>

            {/* Tabel Komponen Penilaian */}
            <div className="overflow-x-auto rounded-2xl border-2 border-[#d4af37]/60 bg-[#fffef8] shadow-sm">
                <table className="w-full min-w-[540px] border-collapse text-center">
                    <thead>
                        <tr className="bg-gradient-to-r from-[#2e1a64] via-[#432386] to-[#2e1a64] text-white">
                            <th className="border-r border-white/15 px-4 py-3.5 text-left text-sm sm:text-lg font-extrabold italic">
                                {data.kolom_komponen}
                            </th>
                            <th className="border-r border-white/15 px-3 py-3.5 text-sm sm:text-lg font-extrabold italic w-[18%]">
                                {data.kolom_cbl}
                            </th>
                            <th className="border-r border-white/15 px-3 py-3.5 text-sm sm:text-lg font-extrabold italic w-[18%]">
                                {data.kolom_pjbl}
                            </th>
                            <th className="px-3 py-3.5 text-sm sm:text-lg font-extrabold italic w-[24%]">
                                {data.kolom_cpjbl}
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[#dfd6be] text-sm sm:text-lg">
                        {data.baris.map((row, idx) => (
                            <tr
                                key={row.id || idx}
                                className={idx % 2 === 1 ? "bg-[#f8f3e3]/80" : "bg-[#fffef8]"}
                            >
                                <td className="border-r border-[#dfd6be] px-4 py-3 text-left font-bold text-[#1e1b4b]">
                                    {row.komponen}
                                </td>
                                <td className="border-r border-[#dfd6be] px-3 py-3">
                                    {renderNilaiSel(row.cbl, row.cbl_badge)}
                                </td>
                                <td className="border-r border-[#dfd6be] px-3 py-3">
                                    {renderNilaiSel(row.pjbl, row.pjbl_badge)}
                                </td>
                                <td className="px-3 py-3">
                                    {renderNilaiSel(row.cpjbl, row.cpjbl_badge)}
                                </td>
                            </tr>
                        ))}

                        {/* Baris TOTAL */}
                        <tr className="bg-gradient-to-r from-[#facc15] via-[#eab308] to-[#facc15] text-[#1e1b4b] font-extrabold text-base sm:text-xl">
                            <td className="border-r border-[#ca8a04]/40 px-4 py-3 text-center uppercase tracking-wide">
                                {data.label_total || "TOTAL"}
                            </td>
                            <td className="border-r border-[#ca8a04]/40 px-3 py-3">
                                {data.total_cbl}
                            </td>
                            <td className="border-r border-[#ca8a04]/40 px-3 py-3">
                                {data.total_pjbl}
                            </td>
                            <td className="px-3 py-3">{data.total_cpjbl}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Banner Catatan Bawah */}
            {data.catatan_bawah && (
                <div className="mx-auto mt-6 max-w-4xl rounded-full border-[3px] border-[#eab308] bg-gradient-to-r from-[#2e1a64] via-[#46268c] to-[#2e1a64] px-4 sm:px-6 py-2.5 text-white shadow-md flex items-center gap-3 sm:gap-4">
                    <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-[#facc15] text-[#2e1a64] shadow">
                        <Target className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2.5]" />
                    </div>
                    <div className="h-7 w-px bg-white/30 shrink-0 hidden sm:block" />
                    <p className="flex-1 text-center text-xs sm:text-base md:text-lg font-bold italic leading-snug">
                        {data.catatan_bawah}
                    </p>
                </div>
            )}
        </div>
    );
}