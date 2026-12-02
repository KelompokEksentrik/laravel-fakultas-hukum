export interface SubSubMenuPublik {
    id: string;
    label: string;
    tipe_link: "internal" | "external";
    url: string;
    aktif: boolean;
    buka_tab_baru?: boolean;
    dibuat_oleh?: string;
    dibuat_pada?: string;
}

export interface SubMenuPublik {
    id: string;
    label: string;
    memiliki_submenu?: boolean;
    tipe_link: "internal" | "external";
    url: string;
    aktif: boolean;
    buka_tab_baru?: boolean;
    dibuat_oleh?: string;
    dibuat_pada?: string;
    children?: SubSubMenuPublik[];
}

export interface ItemMenuPublik {
    id: string;
    label: string;
    memiliki_submenu: boolean;
    tipe_link: "internal" | "external";
    url: string;
    aktif: boolean;
    buka_tab_baru?: boolean;
    dibuat_oleh?: string;
    dibuat_pada?: string;
    children: SubMenuPublik[];
}

export interface PengaturanNavigasiData {
    navbar_aktif: boolean;
    footer_aktif: boolean;
    brand_judul: string;
    brand_subjudul: string;
    menu_items: ItemMenuPublik[];
    footer_deskripsi: string;
    footer_hak_cipta: string;
    footer_email?: string;
    footer_kampus?: FooterKampusItem[];
    footer_kontak?: FooterLinkItem[];
    footer_user_links?: FooterLinkItem[];
    footer_link_terkait?: FooterLinkItem[];
}

export const DEFAULT_NAVIGASI: PengaturanNavigasiData = {
    navbar_aktif: true,
    footer_aktif: true,
    brand_judul: "Ilmu Hukum",
    brand_subjudul: "Universitas Pamulang",
    menu_items: [
        {
            id: "beranda",
            label: "BERANDA",
            memiliki_submenu: false,
            tipe_link: "internal",
            url: "https://hukum.unpam.ac.id/",
            aktif: true,
            buka_tab_baru: false,
            dibuat_oleh: "admin",
            dibuat_pada: "30 November 2026 22:00:00",
            children: [],
        },
        {
            id: "dosen",
            label: "DOSEN",
            memiliki_submenu: false,
            tipe_link: "internal",
            url: "/dosen",
            aktif: true,
            buka_tab_baru: false,
            dibuat_oleh: "admin",
            dibuat_pada: "30 November 2026 22:00:00",
            children: [],
        },
        {
            id: "peta-kurikulum",
            label: "PETA KURIKULUM",
            memiliki_submenu: false,
            tipe_link: "internal",
            url: "/peta-kurikulum",
            aktif: true,
            buka_tab_baru: false,
            dibuat_oleh: "admin",
            dibuat_pada: "30 November 2026 22:00:00",
            children: [],
        },
    ],
    footer_email: "humas@unpam.ac.id",
    footer_kampus: [
        {
            id: "kampus-pusat",
            nama: "Kampus Pusat",
            alamat:
                "Jl. Surya Kencana No.1, Pamulang Bar., Kec. Pamulang, Kota Tangerang Selatan, Banten 15417",
            aktif: true,
        },
        {
            id: "kampus-viktor",
            nama: "Kampus Viktor",
            alamat:
                "Jl. Raya Puspitek, Buaran, Kec. Pamulang, Kota Tangerang Selatan, Banten 15310",
            aktif: true,
        },
        {
            id: "kampus-witana-harja",
            nama: "Kampus Witana Harja",
            alamat:
                "Jl. Witana Harja No.18b, Pamulang Bar., Kec. Pamulang, Kota Tangerang Selatan, Banten 15417",
            aktif: true,
        },
        {
            id: "kampus-serang",
            nama: "Kampus Serang",
            alamat:
                "Jl. Lintas Serang - Jakarta Kampung Malandang Kel. Kelodran Kec. Walantaka, Kota Serang - Banten 42183",
            aktif: true,
        },
    ],
    footer_kontak: [
        { id: "kontak-fakultas", label: "FAKULTAS", url: "/", tipe_link: "internal", aktif: true },
        {
            id: "kontak-universitas",
            label: "UNIVERSITAS",
            url: "https://unpam.ac.id",
            tipe_link: "external",
            aktif: true,
        },
    ],
    footer_user_links: [
        { id: "user-my-unpam", label: "MY UNPAM", url: "https://my.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "user-my-dosen", label: "MY DOSEN", url: "https://mydosen.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "user-lembaga-bahasa", label: "LEMBAGA BAHASA", url: "https://lb.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "user-siskerma", label: "SISKERMA", url: "https://siskerma.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "user-siskemu", label: "SISKEMU", url: "https://siskemu.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "user-event", label: "Event", url: "/kalender-akademik", tipe_link: "internal", aktif: true },
    ],
    footer_link_terkait: [
        { id: "link-web-univ", label: "WEB UNIVERITAS", url: "https://unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "link-lp3", label: "LP3", url: "https://lp3.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "link-lppm", label: "LPPM", url: "https://lppm.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "link-lpm", label: "LPM", url: "https://lpm.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "link-perpus", label: "PERPUSTKAAN", url: "https://perpustakaan.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "link-lsp", label: "LSP", url: "https://lsp.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "link-lkk", label: "LKK", url: "https://lkk.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "link-lka", label: "LKA", url: "https://lka.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "link-pmb", label: "PMB", url: "https://pmb.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "link-kerjasama", label: "LEMBAGA KERJASAMA", url: "https://kerjasama.unpam.ac.id", tipe_link: "external", aktif: true },
        { id: "link-kepegawaian", label: "KEPEGAWAIAN", url: "https://kepegawaian.unpam.ac.id", tipe_link: "external", aktif: true },
    ],
    footer_hak_cipta: "© Ilmu Hukum - All rights reserved",
    footer_deskripsi:
        "Program Studi S-1 Ilmu Hukum — Pengembangan kurikulum berbasis Outcome-Based Education (OBE).",
    // footer_hak_cipta: "© 2026 Fakultas Hukum Universitas Pamulang",
};
const NAVIGASI_CACHE_KEY = "fh_unpam_navigasi_cache_v1";

export function getCachedNavigasi(): PengaturanNavigasiData | null {
    try {
        const raw = sessionStorage.getItem(NAVIGASI_CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return {
            ...DEFAULT_NAVIGASI,
            ...parsed,
            menu_items: normalizeMenuItems(parsed.menu_items ?? []),
        };
    } catch {
        return null;
    }
}

export function setCachedNavigasi(data: PengaturanNavigasiData): void {
    try {
        sessionStorage.setItem(NAVIGASI_CACHE_KEY, JSON.stringify(data));
    } catch {
        // Abaikan jika sessionStorage tidak tersedia
    }
}

const API_BASE =
    import.meta.env.VITE_API_URL?.replace(/\/$/, "") ||
    "https://laravel-fakultas-hukum.onrender.com";

const getAdminHeaders = (): HeadersInit => {
    const token =
        localStorage.getItem("token_fh") ||
        localStorage.getItem("token") ||
        localStorage.getItem("auth_token") ||
        "";

    return {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
};

// Normalisasi agar data JSON lama tetap aman saat dibaca
function normalizeMenuItems(raw: any[]): ItemMenuPublik[] {
    if (!Array.isArray(raw)) return [];
    return raw.map((item) => {
        const children: SubMenuPublik[] = Array.isArray(item.children)
            ? item.children.map((sub: any) => {
                const subChildren: SubSubMenuPublik[] = Array.isArray(sub.children)
                    ? sub.children.map((ss: any) => ({
                        id: String(ss.id ?? Date.now()),
                        label: String(ss.label ?? ""),
                        tipe_link:
                            ss.tipe_link === "external" || /^https?:\/\//i.test(String(ss.url ?? ""))
                                ? "external"
                                : "internal",
                        url: String(ss.url ?? ""),
                        aktif: Boolean(ss.aktif),
                        buka_tab_baru: Boolean(ss.buka_tab_baru),
                        dibuat_oleh: ss.dibuat_oleh || "admin",
                        dibuat_pada: ss.dibuat_pada || "-",
                    }))
                    : [];

                return {
                    id: String(sub.id ?? Date.now()),
                    label: String(sub.label ?? ""),
                    memiliki_submenu:
                        typeof sub.memiliki_submenu === "boolean"
                            ? sub.memiliki_submenu
                            : subChildren.length > 0,
                    tipe_link:
                        sub.tipe_link === "external" || /^https?:\/\//i.test(String(sub.url ?? ""))
                            ? "external"
                            : "internal",
                    url: String(sub.url ?? ""),
                    aktif: Boolean(sub.aktif),
                    buka_tab_baru: Boolean(sub.buka_tab_baru),
                    dibuat_oleh: sub.dibuat_oleh || "admin",
                    dibuat_pada: sub.dibuat_pada || "-",
                    children: subChildren,
                };
            })
            : [];

        const hasSub =
            typeof item.memiliki_submenu === "boolean"
                ? item.memiliki_submenu
                : children.length > 0;

        return {
            id: String(item.id ?? Date.now()),
            label: String(item.label ?? ""),
            memiliki_submenu: hasSub,
            tipe_link:
                item.tipe_link === "external" || /^https?:\/\//i.test(String(item.url ?? ""))
                    ? "external"
                    : "internal",
            url: String(item.url ?? ""),
            aktif: Boolean(item.aktif),
            buka_tab_baru: Boolean(item.buka_tab_baru),
            dibuat_oleh: item.dibuat_oleh || "admin",
            dibuat_pada: item.dibuat_pada || "-",
            children,
        };
    });
}

export const navigasiApi = {
    async getPublik(): Promise<PengaturanNavigasiData> {
        const res = await fetch(`${API_BASE}/api/v1/publik/navigasi`, {
            headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Gagal memuat navigasi publik.");
        const json = await res.json();
        const data = json.data || {};
        const normalized: PengaturanNavigasiData = {
            ...DEFAULT_NAVIGASI,
            ...data,
            menu_items: normalizeMenuItems(data.menu_items ?? DEFAULT_NAVIGASI.menu_items),
        };
        setCachedNavigasi(normalized);
        return normalized;
    },

    async getAdmin(): Promise<PengaturanNavigasiData> {
        const res = await fetch(`${API_BASE}/api/v1/navigasi-publik`, {
            headers: getAdminHeaders(),
        });
        if (!res.ok) throw new Error("Gagal memuat pengaturan navigasi admin.");
        const json = await res.json();
        const data = json.data || {};
        return {
            ...DEFAULT_NAVIGASI,
            ...data,
            menu_items: normalizeMenuItems(data.menu_items ?? DEFAULT_NAVIGASI.menu_items),
        };
    },

    async updateAdmin(payload: PengaturanNavigasiData): Promise<PengaturanNavigasiData> {
        const res = await fetch(`${API_BASE}/api/v1/navigasi-publik`, {
            method: "PUT",
            headers: getAdminHeaders(),
            body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Gagal menyimpan pengaturan navigasi.");
        const json = await res.json();
        const data = json.data || {};
        return {
            ...DEFAULT_NAVIGASI,
            ...data,
            menu_items: normalizeMenuItems(data.menu_items ?? payload.menu_items),
        };
    },
};
export interface FooterLinkItem {
    id: string;
    label: string;
    url: string;
    tipe_link?: "internal" | "external";
    aktif?: boolean;
}

export interface FooterKampusItem {
    id: string;
    nama: string;
    alamat: string;
    aktif?: boolean;
}