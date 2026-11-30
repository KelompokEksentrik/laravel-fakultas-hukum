import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Scale } from "lucide-react";
import {
    DEFAULT_NAVIGASI,
    navigasiApi,
    type PengaturanNavigasiData,
} from "../service/navigasiApi";

interface TataLetakPublikProps {
    children: ReactNode;
}

export default function TataLetakPublik({ children }: TataLetakPublikProps) {
    const { pathname } = useLocation();
    const [config, setConfig] = useState<PengaturanNavigasiData>(DEFAULT_NAVIGASI);
    const [menuTerbuka, setMenuTerbuka] = useState(false);

    useEffect(() => {
        let aktif = true;
        (async () => {
            try {
                const data = await navigasiApi.getPublik();
                if (aktif) setConfig(data);
            } catch {
                // Tetap gunakan DEFAULT_NAVIGASI jika endpoint belum tersedia
            }
        })();
        return () => {
            aktif = false;
        };
    }, []);

    const visibleMenus = config.menu_items.filter((m) => m.aktif);

    const resolveUrl = (rawUrl: string) => {
        const trimmed = rawUrl.trim();
        if (!trimmed) return "/";
        if (trimmed.startsWith("/")) return trimmed;
        if (/^https?:\/\//i.test(trimmed)) return trimmed;
        return `https://${trimmed}`;
    };

    const renderLink = (
        item: (typeof visibleMenus)[number],
        className: string,
        onClick?: () => void
    ) => {
        const targetUrl = resolveUrl(item.url);
        const isExternal = /^https?:\/\//i.test(targetUrl);
        const openNewTab = Boolean(item.buka_tab_baru || isExternal);

        if (isExternal) {
            return (
                <a
                    key={item.id}
                    href={targetUrl}
                    target={openNewTab ? "_blank" : undefined}
                    rel={openNewTab ? "noopener noreferrer" : undefined}
                    onClick={onClick}
                    className={className}
                >
                    {item.label}
                </a>
            );
        }

        return (
            <Link key={item.id} to={targetUrl} onClick={onClick} className={className}>
                {item.label}
            </Link>
        );
    };

    return (
        <div
            className="min-h-screen flex flex-col text-[#222222]"
            style={{ fontFamily: "'Geist', Arial, Helvetica, sans-serif" }}
        >
            {config.navbar_aktif && (
                <header className="sticky top-0 z-30 border-b border-white/15 bg-[#660000]/95 text-white backdrop-blur">
                    <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-4 sm:px-8">
                        <Link to="/" className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-white">
                                <Scale className="h-4 w-4" />
                            </div>
                            <div className="leading-tight">
                                <div className="text-sm font-bold">{config.brand_judul}</div>
                                <div className="text-[11px] text-white/75">{config.brand_subjudul}</div>
                            </div>
                        </Link>

                        {/* Navigasi Desktop */}
                        <nav className="hidden items-center gap-1.5 md:flex">
                            {visibleMenus.map((item) => {
                                const isActive = pathname === item.url;
                                return renderLink(
                                    item,
                                    `rounded-lg px-3.5 py-2 text-xs font-semibold transition ${isActive
                                        ? "bg-white text-[#800000]"
                                        : "text-white/90 hover:bg-white/15 hover:text-white"
                                    }`
                                );
                            })}
                        </nav>

                        {/* Tombol Mobile */}
                        <button
                            type="button"
                            onClick={() => setMenuTerbuka((prev) => !prev)}
                            className="rounded-lg border border-white/20 p-2 text-white hover:bg-white/10 md:hidden"
                            aria-label="Toggle navigasi"
                        >
                            {menuTerbuka ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>

                    {/* Menu Mobile */}
                    {menuTerbuka && (
                        <div className="border-t border-white/15 bg-[#5c0000] px-4 py-3 space-y-1 md:hidden">
                            {visibleMenus.map((item) => {
                                const isActive = pathname === item.url;
                                return renderLink(
                                    item,
                                    `block rounded-lg px-3 py-2 text-sm font-medium ${isActive
                                        ? "bg-white text-[#800000]"
                                        : "text-white/90 hover:bg-white/10"
                                    }`,
                                    () => setMenuTerbuka(false)
                                );
                            })}
                        </div>
                    )}
                </header>
            )}

            <div className="flex-1">{children}</div>

            {config.footer_aktif && (
                <footer className="border-t border-[#e8d5d5] bg-[#4a0000] text-white">
                    <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-4 px-4 py-7 sm:flex-row sm:items-center sm:px-8">
                        <div className="max-w-xl space-y-1">
                            <div className="text-sm font-bold">{config.brand_judul}</div>
                            {config.footer_deskripsi && (
                                <p className="text-xs leading-relaxed text-white/80">
                                    {config.footer_deskripsi}
                                </p>
                            )}
                        </div>
                        <div className="text-xs text-white/75">{config.footer_hak_cipta}</div>
                    </div>
                </footer>
            )}
        </div>
    );
}