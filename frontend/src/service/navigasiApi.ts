export interface ItemMenuPublik {
    id: string;
    label: string;
    url: string;
    aktif: boolean;
    buka_tab_baru?: boolean;
}

export interface PengaturanNavigasiData {
    navbar_aktif: boolean;
    footer_aktif: boolean;
    brand_judul: string;
    brand_subjudul: string;
    menu_items: ItemMenuPublik[];
    footer_deskripsi: string;
    footer_hak_cipta: string;
}

export const DEFAULT_NAVIGASI: PengaturanNavigasiData = {
    navbar_aktif: true,
    footer_aktif: true,
    brand_judul: "Fakultas Hukum UNPAM",
    brand_subjudul: "Universitas Pamulang",
    menu_items: [
        { id: "beranda", label: "Beranda", url: "/", aktif: true, buka_tab_baru: false },
        { id: "dosen", label: "Dosen", url: "/dosen", aktif: true, buka_tab_baru: false },
        { id: "peta-kurikulum", label: "Peta Kurikulum", url: "/peta-kurikulum", aktif: true, buka_tab_baru: false },
    ],
    footer_deskripsi:
        "Program Studi S-1 Ilmu Hukum — Pengembangan kurikulum berbasis Outcome-Based Education (OBE).",
    footer_hak_cipta: "© Fakultas Hukum Universitas Pamulang",
};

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

export const navigasiApi = {
    async getPublik(): Promise<PengaturanNavigasiData> {
        const res = await fetch(`${API_BASE}/api/v1/publik/navigasi`, {
            headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Gagal memuat navigasi publik.");
        const json = await res.json();
        return { ...DEFAULT_NAVIGASI, ...(json.data || {}) };
    },

    async getAdmin(): Promise<PengaturanNavigasiData> {
        const res = await fetch(`${API_BASE}/api/v1/navigasi-publik`, {
            headers: getAdminHeaders(),
        });
        if (!res.ok) throw new Error("Gagal memuat pengaturan navigasi admin.");
        const json = await res.json();
        return { ...DEFAULT_NAVIGASI, ...(json.data || {}) };
    },

    async updateAdmin(payload: PengaturanNavigasiData): Promise<PengaturanNavigasiData> {
        const res = await fetch(`${API_BASE}/api/v1/navigasi-publik`, {
            method: "PUT",
            headers: getAdminHeaders(),
            body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Gagal menyimpan pengaturan navigasi.");
        const json = await res.json();
        return { ...DEFAULT_NAVIGASI, ...(json.data || {}) };
    },
};