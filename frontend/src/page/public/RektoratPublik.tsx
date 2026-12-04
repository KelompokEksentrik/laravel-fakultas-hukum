import { useEffect, useState } from "react";
import { X } from "lucide-react";
import NavbarPublic from "../../layout/navbarpublic";
import {
    DEFAULT_REKTORAT,
    rektoratApi,
    type DataHalamanRektorat,
    type ProfilRektorat,
} from "../../service/rektoratApi";

export default function RektoratPublik() {
    const [data, setData] = useState<DataHalamanRektorat>(DEFAULT_REKTORAT);
    const [selectedProfil, setSelectedProfil] = useState<ProfilRektorat | null>(null);

    useEffect(() => {
        let aktif = true;
        (async () => {
            try {
                const res = await rektoratApi.getPublik();
                if (aktif) setData(res);
            } catch {
                // Fallback ke DEFAULT_REKTORAT
            }
        })();
        return () => {
            aktif = false;
        };
    }, []);

    useEffect(() => {
        if (!selectedProfil) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedProfil(null);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [selectedProfil]);

    const activeItems = [...data.items]
        .filter((item) => item.aktif)
        .sort((a, b) => a.urutan - b.urutan);

    const topRowItems = activeItems.filter((item) => item.kelompok === "top");
    const bottomRowItems = activeItems.filter((item) => item.kelompok === "bottom");

    const renderTopCard = (person: ProfilRektorat, idx: number) => {
        const isTopObjectPosition = idx === 1;
        return (
            <button
                key={person.id}
                type="button"
                onClick={() => setSelectedProfil(person)}
                className="yrk-card-top group flex-1 basis-[210px] max-w-[250px] min-w-[140px] flex flex-col items-center text-center cursor-pointer focus:outline-none transition-transform duration-200 hover:-translate-y-1.5"
            >
                <div
                    className="relative w-full aspect-[1/1.32] rounded-t-full overflow-hidden transition-shadow duration-200 group-hover:shadow-[0_14px_28px_rgba(128,0,0,0.28)]"
                    style={{
                        backgroundColor: "#8c1004",
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px), radial-gradient(circle at 85% 20%, #e63f1a 0%, #b3160a 50%, #660800 100%)",
                        backgroundSize: "14px 14px, 14px 14px, 100% 100%",
                        boxShadow: "0 10px 24px rgba(133,19,27,0.16)",
                    }}
                >
                    {person.foto_url && (
                        <img
                            src={person.foto_url}
                            alt={person.nama}
                            onError={(e) => {
                                (e.currentTarget as HTMLImageElement).style.display = "none";
                            }}
                            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${isTopObjectPosition ? "object-top" : "object-bottom"
                                }`}
                        />
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-200 bg-[#800000]/90 py-1.5 text-[11px] font-medium text-amber-200 tracking-wide">
                        Lihat Profil
                    </div>
                </div>
                <div className="w-full mt-[clamp(12px,1.6vw,16px)]">
                    <div
                        className="yrk-name-top font-bold text-[#800000] leading-[1.25] mb-1.5 group-hover:underline"
                        style={{
                            fontFamily: "'Geist', Arial, sans-serif",
                            fontSize: "clamp(14px, 1.4vw, 17px)",
                        }}
                    >
                        {person.nama}
                    </div>
                    <div
                        className="yrk-role-top font-medium text-[#3a0000] leading-[1.35]"
                        style={{
                            fontFamily: "'Geist', Arial, sans-serif",
                            fontSize: "clamp(11.5px, 1.05vw, 13px)",
                        }}
                    >
                        {person.jabatan}
                    </div>
                </div>
            </button>
        );
    };

    const renderBottomCard = (person: ProfilRektorat, idx: number) => {
        const scaleClass = idx === 1 ? "scale-[1.22] origin-bottom" : "group-hover:scale-105";
        return (
            <button
                key={person.id}
                type="button"
                onClick={() => setSelectedProfil(person)}
                className="yrk-card-bottom group flex-1 basis-[150px] max-w-[190px] min-w-[130px] flex flex-col items-center text-center cursor-pointer focus:outline-none transition-transform duration-200 hover:-translate-y-1.5"
            >
                <div
                    className="relative w-full aspect-[1/1.32] rounded-t-full overflow-hidden transition-shadow duration-200 group-hover:shadow-[0_14px_28px_rgba(128,0,0,0.28)]"
                    style={{
                        backgroundColor: "#8c1004",
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px), radial-gradient(circle at 85% 20%, #e63f1a 0%, #b3160a 50%, #660800 100%)",
                        backgroundSize: "14px 14px, 14px 14px, 100% 100%",
                        boxShadow: "0 10px 24px rgba(133,19,27,0.16)",
                    }}
                >
                    {person.foto_url && (
                        <img
                            src={person.foto_url}
                            alt={person.nama}
                            onError={(e) => {
                                (e.currentTarget as HTMLImageElement).style.display = "none";
                            }}
                            className={`absolute inset-0 w-full h-full object-cover object-bottom transition-transform duration-300 ${scaleClass}`}
                        />
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-200 bg-[#800000]/90 py-1.5 text-[10.5px] font-medium text-amber-200 tracking-wide">
                        Lihat Profil
                    </div>
                </div>
                <div className="w-full mt-[clamp(12px,1.6vw,16px)]">
                    <div
                        className="yrk-name-bottom font-bold text-[#800000] leading-[1.25] mb-1.5 group-hover:underline"
                        style={{
                            fontFamily: "'Geist', Arial, sans-serif",
                            fontSize: "clamp(12.5px, 1.15vw, 15px)",
                        }}
                    >
                        {person.nama}
                    </div>
                    <div
                        className="yrk-role-bottom font-medium text-[#3a0000] leading-[1.35]"
                        style={{
                            fontFamily: "'Geist', Arial, sans-serif",
                            fontSize: "clamp(11px, 0.95vw, 12px)",
                        }}
                    >
                        {person.jabatan}
                    </div>
                </div>
            </button>
        );
    };

    return (
        <NavbarPublic>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800&family=Great+Vibes&display=swap');

        @media screen and (max-width: 640px) {
          .yrk-header {
            gap: 12px 18px !important;
          }
          .yrk-logo-left {
            order: 1 !important;
          }
          .yrk-logo-right {
            order: 2 !important;
          }
          .yrk-header-title {
            order: 3 !important;
            flex: 0 0 100% !important;
            width: 100% !important;
          }
        }

        @media screen and (max-width: 480px) {
          .yrk-outer-pad {
            padding: 16px 10px !important;
          }
          .yrk-inner-card {
            padding: 20px 14px !important;
            border-radius: 14px !important;
          }
        }

        @media screen and (max-width: 540px) {
          .yrk-row-top {
            flex-direction: row !important;
            flex-wrap: wrap !important;
            justify-content: center !important;
            gap: 14px !important;
          }
          .yrk-card-top {
            flex: 0 0 calc(50% - 10px) !important;
            max-width: calc(50% - 10px) !important;
            min-width: 130px !important;
          }
        }

        @media screen and (max-width: 600px) {
          .yrk-row-bottom {
            flex-wrap: wrap !important;
            justify-content: center !important;
            gap: 12px !important;
          }
          .yrk-card-bottom {
            flex: 0 0 calc(50% - 8px) !important;
            max-width: calc(50% - 8px) !important;
            min-width: 110px !important;
          }
        }

        @media screen and (max-width: 360px) {
          .yrk-name-top {
            font-size: 12.5px !important;
          }
          .yrk-role-top {
            font-size: 10.5px !important;
          }
          .yrk-name-bottom {
            font-size: 11px !important;
          }
          .yrk-role-bottom {
            font-size: 10px !important;
          }
        }
      `}</style>

            <div
                className="yrk-outer-pad w-full py-[30px] px-4 bg-white text-[#2d2020]"
                style={{ fontFamily: "'Geist', Arial, Helvetica, sans-serif" }}
            >
                <div
                    className="yrk-inner-card w-full max-w-[860px] mx-auto py-9 px-7 rounded-[22px] border border-[#e0dada]"
                    style={{
                        backgroundColor: "#ffffff",
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.65), rgba(255,255,255,0.65)), url('${data.background_url}')`,
                        backgroundPosition: "center center",
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "cover",
                        boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
                    }}
                >
                    {/* HEADER LOGO & JUDUL */}
                    <div className="yrk-header flex items-center justify-center gap-[clamp(10px,2vw,20px)] mb-[clamp(22px,3.5vw,36px)] flex-wrap">
                        <div className="yrk-logo-left shrink-0">
                            <img
                                src={data.logo_kiri_url}
                                alt="Logo Yayasan"
                                onError={(e) => {
                                    (e.currentTarget as HTMLImageElement).style.display = "none";
                                }}
                                className="w-[clamp(44px,6vw,64px)] h-auto block"
                                style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.12))" }}
                            />
                        </div>

                        <div className="yrk-header-title shrink-0 text-center">
                            <div
                                className="font-medium text-[#c0392b] tracking-[1px] uppercase"
                                style={{
                                    fontFamily: "'Geist', Arial, sans-serif",
                                    fontSize: "clamp(14px, 2vw, 24px)",
                                }}
                            >
                                {data.judul_kecil}
                            </div>

                            <div
                                className="font-medium leading-[1.1] tracking-[-1px] uppercase"
                                style={{
                                    fontFamily: "'Geist', Arial, sans-serif",
                                    fontSize: "clamp(18px, 4vw, 44px)",
                                    background:
                                        "linear-gradient(to right,#800000 0%,#e13c23 45%,#800000 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                    color: "#800000",
                                }}
                            >
                                {data.judul_utama}
                            </div>
                        </div>

                        <div className="yrk-logo-right shrink-0">
                            <img
                                src={data.logo_kanan_url}
                                alt="Logo Universitas Pamulang"
                                onError={(e) => {
                                    (e.currentTarget as HTMLImageElement).style.display = "none";
                                }}
                                className="w-[clamp(44px,6vw,64px)] h-auto block"
                                style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.12))" }}
                            />
                        </div>
                    </div>

                    {/* SUSUNAN PIMPINAN YAYASAN & REKTORAT */}
                    <div className="w-full my-[clamp(20px,3.5vw,36px)] mb-[clamp(24px,4vw,40px)]">
                        {topRowItems.length > 0 && (
                            <div className="yrk-row-top flex flex-row flex-wrap justify-center items-start gap-[clamp(16px,2.8vw,28px)] mb-[clamp(32px,4.5vw,46px)] w-full">
                                {topRowItems.map((person, idx) => renderTopCard(person, idx))}
                            </div>
                        )}

                        {bottomRowItems.length > 0 && (
                            <div className="yrk-row-bottom flex flex-row flex-wrap justify-center items-start gap-[clamp(10px,1.8vw,18px)] w-full">
                                {bottomRowItems.map((person, idx) => renderBottomCard(person, idx))}
                            </div>
                        )}
                    </div>

                    <div className="w-3/5 max-w-[400px] mx-auto mt-[30px] h-px bg-[#d8b4b4]" />

                    <div className="mt-[22px] text-center">
                        <span
                            className="font-medium leading-[1.4]"
                            style={{
                                fontFamily: "'Great Vibes', cursive",
                                fontSize: "clamp(25px, 4vw, 42px)",
                                background:
                                    "linear-gradient(to right,#800000 0%,#e13c23 45%,#800000 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            {data.tagline}
                        </span>
                    </div>
                </div>
            </div>

            {/* MODAL DETAIL PROFIL REKTORAT / PIMPINAN */}
            {selectedProfil && (
                <div
                    onClick={() => setSelectedProfil(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-[2px]"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-3xl rounded-xl border-4 border-[#a3e635] bg-white p-6 sm:p-8 shadow-2xl max-h-[88vh] flex flex-col"
                        style={{ fontFamily: "'Geist', Arial, sans-serif" }}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedProfil(null)}
                            aria-label="Tutup modal profil"
                            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        <div className="text-center pb-5 border-b border-slate-100 pr-8">
                            <h2 className="text-xl sm:text-2xl font-bold text-[#0f172a]">
                                {selectedProfil.nama}
                            </h2>
                            <p className="mt-1 text-xs sm:text-sm font-medium text-slate-500">
                                {selectedProfil.jabatan}
                            </p>
                        </div>

                        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start overflow-y-auto pr-1">
                            <div className="md:col-span-4 flex flex-col items-center text-center">
                                <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-slate-200 shadow-md bg-slate-100 shrink-0">
                                    {selectedProfil.foto_url ? (
                                        <img
                                            src={selectedProfil.foto_url}
                                            alt={selectedProfil.nama}
                                            onError={(e) => {
                                                (e.currentTarget as HTMLImageElement).style.display = "none";
                                            }}
                                            className="w-full h-full object-cover object-top"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                                            Tanpa Foto
                                        </div>
                                    )}
                                </div>
                                <div className="mt-3 text-xs sm:text-sm font-bold text-[#0f172a]">
                                    {selectedProfil.nama}
                                </div>
                                <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                                    {selectedProfil.jabatan}
                                </div>
                            </div>

                            <div className="md:col-span-8 text-xs sm:text-sm leading-relaxed text-slate-700 space-y-3 whitespace-pre-line">
                                {selectedProfil.biografi ||
                                    "Informasi profil lengkap pimpinan belum ditambahkan."}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </NavbarPublic>
    );
}