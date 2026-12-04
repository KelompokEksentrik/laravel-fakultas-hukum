export type KelompokPimpinan = "top" | "bottom";

export interface ProfilRektorat {
    id: string;
    nama: string;
    jabatan: string;
    kelompok: KelompokPimpinan;
    foto_url: string;
    biografi: string;
    urutan: number;
    aktif: boolean;
}

export interface DataHalamanRektorat {
    judul_kecil: string;
    judul_utama: string;
    tagline: string;
    logo_kiri_url: string;
    logo_kanan_url: string;
    background_url: string;
    items: ProfilRektorat[];
}

const RAW_API_BASE = (
    (import.meta as { env?: { VITE_API_BASE_URL?: string; VITE_API_URL?: string } })
        .env?.VITE_API_BASE_URL ||
    (import.meta as { env?: { VITE_API_BASE_URL?: string; VITE_API_URL?: string } })
        .env?.VITE_API_URL ||
    ""
)
    .trim()
    .replace(/\/+$/, "");

// Jika sudah diakhiri /api/v1 pakai langsung, jika belum tambahkan /api/v1
const API_V1_BASE = RAW_API_BASE
    ? RAW_API_BASE.endsWith("/api/v1")
        ? RAW_API_BASE
        : `${RAW_API_BASE}/api/v1`
    : "";

const API_ORIGIN = API_V1_BASE.replace(/\/api\/v1$/, "");

function resolveAssetUrl(url?: string): string {
    const trimmed = (url || "").trim();
    if (!trimmed) return "";
    if (trimmed.includes("cms.unpam.ac.id/storage/assets/pages/content/")) {
        return "";
    }
    if (
        trimmed.startsWith("http://") ||
        trimmed.startsWith("https://") ||
        trimmed.startsWith("data:") ||
        trimmed.startsWith("blob:")
    ) {
        return trimmed;
    }
    if (trimmed.startsWith("/")) {
        return API_ORIGIN ? `${API_ORIGIN}${trimmed}` : trimmed;
    }
    return API_ORIGIN ? `${API_ORIGIN}/${trimmed}` : `/${trimmed}`;
}

export const DEFAULT_REKTORAT: DataHalamanRektorat = {
    judul_kecil: "PIMPINAN YAYASAN & REKTORAT",
    judul_utama: "UNIVERSITAS PAMULANG",
    tagline: "Berbagi Untuk Negeri",
    logo_kiri_url: "https://satu.unpam.ac.id/assets/ysj-logo-AIAnzpNM.png",
    logo_kanan_url: "https://satu.unpam.ac.id/assets/unpam-logo-BVyurWhA.png",
    background_url: "",
    items: [
        {
            id: "pimpinan-1",
            nama: "Dr. (H.C) Drs. H. Darsono",
            jabatan: "Pendiri Yayasan Sasmita Jaya & Universitas Pamulang",
            kelompok: "top",
            foto_url: "",
            biografi:
                "Pendiri Yayasan Sasmita Jaya dan Universitas Pamulang yang mendedikasikan hidupnya untuk memperluas akses pendidikan tinggi terjangkau dan berkualitas bagi masyarakat luas.",
            urutan: 1,
            aktif: true,
        },
        {
            id: "pimpinan-2",
            nama: "Dr. Pranoto, S.E., M.M.",
            jabatan: "Ketua Yayasan Sasmita Jaya",
            kelompok: "top",
            foto_url: "",
            biografi:
                "Ketua Yayasan Sasmita Jaya yang memimpin pengembangan tata kelola kelembagaan, kemandirian pendidikan, serta penguatan ekosistem akademik di lingkungan Yayasan Sasmita Jaya dan Universitas Pamulang.",
            urutan: 2,
            aktif: true,
        },
        {
            id: "pimpinan-3",
            nama: "Dr. E. Nurzaman, AM, M.M., M.Si.",
            jabatan: "Rektor Universitas Pamulang",
            kelompok: "top",
            foto_url: "",
            biografi:
                "Dr. E. Nurzaman AM adalah seorang akademisi dengan pengalaman dalam bidang manajemen pendidikan, pengembangan sumber daya manusia, serta peningkatan kompetensi guru dan tenaga kependidikan. Menjabat sebagai Rektor Universitas Pamulang dan memiliki rekam jejak panjang dalam pengelolaan akademik, pengembangan kelembagaan, serta pelatihan kepemimpinan pendidikan.",
            urutan: 3,
            aktif: true,
        },
        {
            id: "pimpinan-4",
            nama: "Assoc. Prof. Dr. Ubaid Al Faruq, S.Pd., M.Pd.",
            jabatan: "Wakil Rektor I",
            kelompok: "bottom",
            foto_url: "",
            biografi:
                "Wakil Rektor I Bidang Akademik yang mengoordinasikan pengembangan kurikulum, mutu pembelajaran, layanan akademik mahasiswa, serta penjaminan kualitas proses belajar mengajar.",
            urutan: 4,
            aktif: true,
        },
        {
            id: "pimpinan-5",
            nama: "Assoc. Prof. Dr. M. Wildan, S.S., M.A.",
            jabatan: "Wakil Rektor II",
            kelompok: "bottom",
            foto_url: "",
            biografi:
                "Wakil Rektor II Bidang Sumber Daya, Keuangan, dan Umum yang mengelola perencanaan anggaran, pengembangan SDM, sarana prasarana, serta dukungan operasional kampus.",
            urutan: 5,
            aktif: true,
        },
        {
            id: "pimpinan-6",
            nama: "Assoc. Prof. Dr. Dameis Surya Anggara, S.Pd., M.Pd.",
            jabatan: "Wakil Rektor III",
            kelompok: "bottom",
            foto_url: "",
            biografi:
                "Wakil Rektor III Bidang Kemahasiswaan dan Alumni yang membina organisasi kemahasiswaan, pengembangan minat bakat, prestasi mahasiswa, serta jejaring alumni.",
            urutan: 6,
            aktif: true,
        },
        {
            id: "pimpinan-7",
            nama: "Prof. Dr. Oksidelfa Yanto, S.H., M.H.",
            jabatan: "Wakil Rektor IV",
            kelompok: "bottom",
            foto_url: "",
            biografi:
                "Wakil Rektor IV Bidang Kerja Sama, Penelitian, dan Pengabdian kepada Masyarakat yang memperluas kemitraan strategis dalam maupun luar negeri serta penguatan riset dan pengabdian.",
            urutan: 7,
            aktif: true,
        },
    ],
};

function normalisasiData(raw: unknown): DataHalamanRektorat {
    const obj = (raw && typeof raw === "object" ? raw : {}) as Partial<DataHalamanRektorat>;
    const items = Array.isArray(obj.items)
        ? obj.items.map((item, idx) => ({
            id: item.id || `pimpinan-${idx + 1}`,
            nama: item.nama || "",
            jabatan: item.jabatan || "",
            kelompok: (item.kelompok === "bottom" ? "bottom" : "top") as KelompokPimpinan,
            foto_url: resolveAssetUrl(item.foto_url),
            biografi: item.biografi || "",
            urutan: typeof item.urutan === "number" ? item.urutan : idx + 1,
            aktif: item.aktif !== false,
        }))
        : DEFAULT_REKTORAT.items;

    return {
        judul_kecil: obj.judul_kecil ?? DEFAULT_REKTORAT.judul_kecil,
        judul_utama: obj.judul_utama ?? DEFAULT_REKTORAT.judul_utama,
        tagline: obj.tagline ?? DEFAULT_REKTORAT.tagline,
        logo_kiri_url:
            resolveAssetUrl(obj.logo_kiri_url) || DEFAULT_REKTORAT.logo_kiri_url,
        logo_kanan_url:
            resolveAssetUrl(obj.logo_kanan_url) || DEFAULT_REKTORAT.logo_kanan_url,
        background_url: resolveAssetUrl(obj.background_url),
        items,
    };
}

function getAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
        Accept: "application/json",
    };
    const token =
        localStorage.getItem("token_fh") ||
        localStorage.getItem("token") ||
        localStorage.getItem("auth_token") ||
        sessionStorage.getItem("token");
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }
    return headers;
}

export const rektoratApi = {
    async getPublik(): Promise<DataHalamanRektorat> {
        if (!API_V1_BASE) return DEFAULT_REKTORAT;

        const res = await fetch(`${API_V1_BASE}/publik/rektorat`, {
            headers: { Accept: "application/json" },
            cache: "no-store",
        });
        if (!res.ok) {
            throw new Error(`Gagal memuat data rektorat publik (${res.status}).`);
        }
        const json = await res.json();
        return normalisasiData(json.data ?? json);
    },

    async getAdmin(): Promise<DataHalamanRektorat> {
        if (!API_V1_BASE) return DEFAULT_REKTORAT;

        const res = await fetch(`${API_V1_BASE}/admin/rektorat`, {
            headers: getAuthHeaders(),
            credentials: "include",
            cache: "no-store",
        });
        if (!res.ok) {
            throw new Error(`Gagal memuat data rektorat admin (${res.status}).`);
        }
        const json = await res.json();
        return normalisasiData(json.data ?? json);
    },

    async updateAdmin(payload: DataHalamanRektorat): Promise<DataHalamanRektorat> {
        const normalized = normalisasiData(payload);
        if (!API_V1_BASE) {
            throw new Error("VITE_API_BASE_URL belum dikonfigurasi.");
        }

        const res = await fetch(`${API_V1_BASE}/admin/rektorat`, {
            method: "PUT",
            headers: {
                ...getAuthHeaders(),
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify(normalized),
        });
        if (!res.ok) {
            const errText = await res.text().catch(() => "");
            throw new Error(
                `Gagal menyimpan data rektorat (${res.status})${errText ? `: ${errText}` : "."}`
            );
        }
        const json = await res.json();
        return normalisasiData(json.data ?? normalized);
    },

    async uploadGambar(file: File): Promise<string> {
        if (API_V1_BASE) {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("folder", "rektorat");

            const res = await fetch(`${API_V1_BASE}/admin/upload`, {
                method: "POST",
                headers: getAuthHeaders(),
                credentials: "include",
                body: formData,
            });

            if (!res.ok) {
                const errJson = await res.json().catch(() => null);
                const errMsg = errJson?.message || errJson?.pesan;
                throw new Error(errMsg || `Gagal mengunggah gambar (${res.status}).`);
            }

            const json = await res.json();
            const rawUrl = json.url || json.data?.url || json.path || json.data?.path;
            if (typeof rawUrl === "string" && rawUrl.trim()) {
                return resolveAssetUrl(rawUrl);
            }
        }

        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                if (typeof reader.result === "string") {
                    resolve(reader.result);
                } else {
                    reject(new Error("Gagal membaca file gambar."));
                }
            };
            reader.onerror = () => reject(new Error("Gagal memuat file gambar."));
            reader.readAsDataURL(file);
        });
    },
};