import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Scale, X } from "lucide-react";
import {
    DEFAULT_NAVIGASI,
    navigasiApi,
    type ItemMenuPublik,
    type PengaturanNavigasiData,
    type SubMenuPublik,
} from "../service/navigasiApi";

interface NavbarPublicProps {
    children: ReactNode;
}

export default function NavbarPublic({ children }: NavbarPublicProps) {
    const { pathname } = useLocation();
    const [config, setConfig] = useState<PengaturanNavigasiData>(DEFAULT_NAVIGASI);
    const [menuTerbuka, setMenuTerbuka] = useState(false);
    const [openMobileSubId, setOpenMobileSubId] = useState<string | null>(null);

    useEffect(() => {
        let aktif = true;
        (async () => {
            try {
                const data = await navigasiApi.getPublik();
                if (aktif) setConfig(data);
            } catch {
                // Fallback DEFAULT_NAVIGASI
            }
        })();
        return () => {
            aktif = false;
        };
    }, []);

    const visibleMenus = config.menu_items.filter((m) => m.aktif);

    const resolveUrl = (rawUrl: string, tipeLink?: "internal" | "external") => {
        const trimmed = rawUrl.trim();
        if (!trimmed) return "/";
        if (tipeLink === "internal" || trimmed.startsWith("/")) {
            return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
        }
        if (/^https?:\/\//i.test(trimmed)) return trimmed;
        return `https://${trimmed}`;
    };

    const renderAnchorOrLink = (
        item: {
            id: string;
            label: string;
            url: string;
            tipe_link?: "internal" | "external";
            buka_tab_baru?: boolean;
        },
        className: string,
        onClick?: () => void
    ) => {
        const targetUrl = resolveUrl(item.url, item.tipe_link);
        const isExternal =
            item.tipe_link === "external" || /^https?:\/\//i.test(targetUrl);

        if (isExternal) {
            return (
                <a
                    key={item.id}
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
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

    const renderDesktopItem = (item: ItemMenuPublik) => {
        const activeChildren = (item.children || []).filter((c) => c.aktif);
        const hasDropdown = item.memiliki_submenu && activeChildren.length > 0;

        if (hasDropdown) {
            const isChildActive = activeChildren.some((c) => pathname === c.url);
            return (
                <div key={item.id} className="relative group">
                    <button
                        type="button"
                        className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${isChildActive
                                ? "bg-white text-[#800000]"
                                : "text-white/90 hover:bg-white/15 hover:text-white"
                            }`}
                    >
                        <span>{item.label}</span>
                        <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                    </button>

                    <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-1.5 z-40 min-w-[230px]">
                        <div className="rounded-xl border border-[#e8d5d5] bg-white py-1.5 shadow-lg">
                            {activeChildren.map((sub: SubMenuPublik) => {
                                const subActive = pathname === sub.url;
                                return renderAnchorOrLink(
                                    sub,
                                    `block px-4 py-2.5 text-xs font-medium transition ${subActive
                                        ? "bg-[#fbf0f0] font-semibold text-[#800000]"
                                        : "text-slate-700 hover:bg-[#fff6f6] hover:text-[#800000]"
                                    }`
                                );
                            })}
                        </div>
                    </div>
                </div>
            );
        }

        const isActive = pathname === item.url;
        return renderAnchorOrLink(
            item,
            `rounded-lg px-3.5 py-2 text-xs font-semibold transition ${isActive
                ? "bg-white text-[#800000]"
                : "text-white/90 hover:bg-white/15 hover:text-white"
            }`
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
                            {visibleMenus.map(renderDesktopItem)}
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
                                const activeChildren = (item.children || []).filter((c) => c.aktif);
                                const hasDropdown = item.memiliki_submenu && activeChildren.length > 0;

                                if (hasDropdown) {
                                    const isOpen = openMobileSubId === item.id;
                                    return (
                                        <div key={item.id} className="space-y-1">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setOpenMobileSubId((prev) => (prev === item.id ? null : item.id))
                                                }
                                                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10"
                                            >
                                                <span>{item.label}</span>
                                                <ChevronDown
                                                    className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""
                                                        }`}
                                                />
                                            </button>
                                            {isOpen && (
                                                <div className="ml-3 space-y-1 border-l border-white/20 pl-3">
                                                    {activeChildren.map((sub) =>
                                                        renderAnchorOrLink(
                                                            sub,
                                                            `block rounded-lg px-3 py-2 text-xs font-medium ${pathname === sub.url
                                                                ? "bg-white text-[#800000]"
                                                                : "text-white/85 hover:bg-white/10"
                                                            }`,
                                                            () => setMenuTerbuka(false)
                                                        )
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    );
                                }

                                const isActive = pathname === item.url;
                                return renderAnchorOrLink(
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