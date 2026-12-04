import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Plus, SquarePen, Trash2, Upload, X } from "lucide-react";
import TataLetakDashboard from "../../layout/dashboard";
import { tampilkanAlert } from "../../komponen/ModalAlert";
import {
    DEFAULT_REKTORAT,
    rektoratApi,
    type DataHalamanRektorat,
    type KelompokPimpinan,
    type ProfilRektorat,
} from "../../service/rektoratApi";

type ModalProfilState =
    | { kind: "closed" }
    | { kind: "create" }
    | { kind: "edit"; item: ProfilRektorat };

export default function RektoratAdmin() {
    const [form, setForm] = useState<DataHalamanRektorat>(DEFAULT_REKTORAT);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploadingFoto, setUploadingFoto] = useState(false);
    const [pesan, setPesan] = useState<{ type: "success" | "error"; text: string } | null>(
        null
    );

    const [modal, setModal] = useState<ModalProfilState>({ kind: "closed" });
    const [fNama, setFNama] = useState("");
    const [fJabatan, setFJabatan] = useState("");
    const [fKelompok, setFKelompok] = useState<KelompokPimpinan>("top");
    const [fFotoUrl, setFFotoUrl] = useState("");
    const [gagalFotoModal, setGagalFotoModal] = useState(false);
    const [fBiografi, setFBiografi] = useState("");
    const [fUrutan, setFUrutan] = useState(1);
    const [fAktif, setFAktif] = useState(true);

    useEffect(() => {
        let aktif = true;
        (async () => {
            try {
                setLoading(true);
                const res = await rektoratApi.getAdmin();
                if (aktif) setForm(res);
            } catch (err) {
                if (aktif) {
                    setPesan({
                        type: "error",
                        text: err instanceof Error ? err.message : "Gagal memuat data rektorat.",
                    });
                }
            } finally {
                if (aktif) setLoading(false);
            }
        })();
        return () => {
            aktif = false;
        };
    }, []);

    useEffect(() => {
        setGagalFotoModal(false);
    }, [fFotoUrl, modal]);

    const bukaModalTambah = () => {
        setFNama("");
        setFJabatan("");
        setFKelompok("top");
        setFFotoUrl("");
        setGagalFotoModal(false);
        setFBiografi("");
        setFUrutan(form.items.length + 1);
        setFAktif(true);
        setModal({ kind: "create" });
    };

    const bukaModalEdit = (item: ProfilRektorat) => {
        setFNama(item.nama);
        setFJabatan(item.jabatan);
        setFKelompok(item.kelompok);
        setFFotoUrl(item.foto_url);
        setGagalFotoModal(false);
        setFBiografi(item.biografi);
        setFUrutan(item.urutan);
        setFAktif(item.aktif);
        setModal({ kind: "edit", item });
    };

    const handleFileImport = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
            setUploadingFoto(true);
            setPesan(null);
            const url = await rektoratApi.uploadGambar(file);
            setFFotoUrl(url);
            setGagalFotoModal(false);
        } catch (err) {
            setPesan({
                type: "error",
                text: err instanceof Error ? err.message : "Gagal mengimpor gambar.",
            });
        } finally {
            setUploadingFoto(false);
            e.target.value = "";
        }
    };

    const handleSimpanModal = (e: FormEvent) => {
        e.preventDefault();
        if (!fNama.trim() || !fJabatan.trim()) return;

        if (modal.kind === "create") {
            const baru: ProfilRektorat = {
                id: `pimpinan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                nama: fNama.trim(),
                jabatan: fJabatan.trim(),
                kelompok: fKelompok,
                foto_url: fFotoUrl.trim(),
                biografi: fBiografi.trim(),
                urutan: Number(fUrutan) || form.items.length + 1,
                aktif: fAktif,
            };
            setForm((prev) => ({ ...prev, items: [...prev.items, baru] }));
        } else if (modal.kind === "edit") {
            setForm((prev) => ({
                ...prev,
                items: prev.items.map((it) =>
                    it.id === modal.item.id
                        ? {
                            ...it,
                            nama: fNama.trim(),
                            jabatan: fJabatan.trim(),
                            kelompok: fKelompok,
                            foto_url: fFotoUrl.trim(),
                            biografi: fBiografi.trim(),
                            urutan: Number(fUrutan) || it.urutan,
                            aktif: fAktif,
                        }
                        : it
                ),
            }));
        }

        setModal({ kind: "closed" });
    };

    const handleHapusItem = (id: string) => {
        setForm((prev) => ({
            ...prev,
            items: prev.items.filter((it) => it.id !== id),
        }));
    };

    const handleSimpanSemua = async (e: FormEvent) => {
        e.preventDefault();
        try {
            setSaving(true);
            setPesan(null);
            const disimpan = await rektoratApi.updateAdmin(form);
            setForm(disimpan);
            const msg = "Perubahan data Pimpinan Yayasan & Rektorat berhasil disimpan.";
            setPesan({
                type: "success",
                text: msg,
            });
            tampilkanAlert(msg);
        } catch (err) {
            setPesan({
                type: "error",
                text: err instanceof Error ? err.message : "Gagal menyimpan perubahan.",
            });
        } finally {
            setSaving(false);
        }
    };

    const sortedItems = [...form.items].sort((a, b) => a.urutan - b.urutan);

    return (
        <TataLetakDashboard
            judulHalaman="Rektorat & Pimpinan Yayasan"
            subJudul="Kelola foto, jabatan, biografi modal, serta urutan pimpinan yayasan dan rektorat"
        >
            {loading ? (
                <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
                    Memuat data rektorat...
                </div>
            ) : (
                <form onSubmit={handleSimpanSemua} className="space-y-6">
                    {pesan && (
                        <div
                            className={`rounded-lg border px-4 py-3 text-sm font-medium ${pesan.type === "success"
                                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                    : "border-red-200 bg-red-50 text-red-800"
                                }`}
                        >
                            {pesan.text}
                        </div>
                    )}

                    {/* Pengaturan Header & Tagline Halaman Rektorat */}
                    <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-3">
                        <div>
                            <label className="mb-1 block text-xs font-semibold text-slate-700">
                                Judul Atas
                            </label>
                            <input
                                type="text"
                                value={form.judul_kecil}
                                onChange={(e) => setForm({ ...form, judul_kecil: e.target.value })}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-semibold text-slate-700">
                                Judul Utama
                            </label>
                            <input
                                type="text"
                                value={form.judul_utama}
                                onChange={(e) => setForm({ ...form, judul_utama: e.target.value })}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-semibold text-slate-700">
                                Tagline Bawah
                            </label>
                            <input
                                type="text"
                                value={form.tagline}
                                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>
                    </div>

                    {/* Tabel Daftar Pimpinan / Rektorat */}
                    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
                            <div>
                                <h2 className="text-sm font-bold text-slate-900">
                                    Daftar Pimpinan Yayasan &amp; Rektorat
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Tambah, ubah, atau hapus profil beserta informasi yang tampil di modal publik
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={bukaModalTambah}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#800000] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#660000] cursor-pointer"
                            >
                                <Plus className="h-4 w-4" />
                                <span>Tambah Profil</span>
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                    <tr>
                                        <th className="px-4 py-3">Urutan</th>
                                        <th className="px-4 py-3">Foto</th>
                                        <th className="px-4 py-3">Nama &amp; Jabatan</th>
                                        <th className="px-4 py-3">Baris</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {sortedItems.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="px-4 py-8 text-center text-xs text-slate-500">
                                                Belum ada profil pimpinan. Klik <strong>+ Tambah Profil</strong> untuk menambahkan.
                                            </td>
                                        </tr>
                                    ) : (
                                        sortedItems.map((item) => (
                                            <tr key={item.id} className="hover:bg-slate-50/70">
                                                <td className="px-4 py-3 text-xs font-semibold text-slate-700">
                                                    {item.urutan}
                                                </td>
                                                <td className="px-4 py-3">
                                                    {item.foto_url ? (
                                                        <img
                                                            src={item.foto_url}
                                                            alt={item.nama}
                                                            onError={(e) => {
                                                                (e.currentTarget as HTMLImageElement).style.display = "none";
                                                            }}
                                                            className="h-11 w-11 rounded-lg object-cover border border-slate-200"
                                                        />
                                                    ) : (
                                                        <div className="h-11 w-11 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] text-slate-400">
                                                            No Img
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="font-semibold text-slate-900">{item.nama}</div>
                                                    <div className="text-xs text-slate-500">{item.jabatan}</div>
                                                </td>
                                                <td className="px-4 py-3 text-xs text-slate-700">
                                                    {item.kelompok === "top" ? "Baris 1 (Utama)" : "Baris 2 (Wakil Rektor)"}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span
                                                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${item.aktif
                                                                ? "bg-emerald-50 text-emerald-700"
                                                                : "bg-slate-100 text-slate-500"
                                                            }`}
                                                    >
                                                        {item.aktif ? "Aktif" : "Nonaktif"}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => bukaModalEdit(item)}
                                                            title="Ubah Profil"
                                                            className="rounded p-1.5 text-slate-700 hover:bg-slate-100 cursor-pointer"
                                                        >
                                                            <SquarePen className="h-4 w-4" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleHapusItem(item.id)}
                                                            title="Hapus Profil"
                                                            className="rounded p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={saving}
                            className="rounded-lg bg-[#800000] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#660000] disabled:opacity-50 cursor-pointer"
                        >
                            {saving ? "Menyimpan..." : "Simpan Semua Perubahan"}
                        </button>
                    </div>
                </form>
            )}

            {/* MODAL TAMBAH / UBAH PROFIL */}
            {modal.kind !== "closed" && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
                    <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                            <h3 className="text-base font-bold text-slate-900">
                                {modal.kind === "create" ? "Tambah Profil Pimpinan" : "Ubah Profil Pimpinan"}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setModal({ kind: "closed" })}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSimpanModal} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                                        Nama Lengkap &amp; Gelar <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={fNama}
                                        onChange={(e) => setFNama(e.target.value)}
                                        placeholder="Contoh: Dr. E. Nurzaman, AM, M.M., M.Si."
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                                        Jabatan <span className="text-red-600">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={fJabatan}
                                        onChange={(e) => setFJabatan(e.target.value)}
                                        placeholder="Contoh: Rektor Universitas Pamulang"
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                                        Kelompok Baris Tampilan
                                    </label>
                                    <select
                                        value={fKelompok}
                                        onChange={(e) => setFKelompok(e.target.value as KelompokPimpinan)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    >
                                        <option value="top">Baris 1 (Pimpinan Utama)</option>
                                        <option value="bottom">Baris 2 (Wakil Rektor)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                                        Nomor Urut
                                    </label>
                                    <input
                                        type="number"
                                        min={1}
                                        value={fUrutan}
                                        onChange={(e) => setFUrutan(Number(e.target.value))}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                            </div>

                            {/* Input URL Foto + Upload File Gambar dari File Manager */}
                            <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <label className="text-xs font-semibold text-slate-700">
                                        URL Foto atau Import File Gambar
                                    </label>
                                    <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer">
                                        <Upload className="h-3.5 w-3.5" />
                                        <span>{uploadingFoto ? "Mengimpor..." : "Import dari File Manager"}</span>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileImport}
                                            className="hidden"
                                        />
                                    </label>
                                </div>

                                <input
                                    type="text"
                                    value={fFotoUrl}
                                    onChange={(e) => setFFotoUrl(e.target.value)}
                                    placeholder="https://cms.unpam.ac.id/storage/... atau hasil import file"
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                                />

                                {fFotoUrl && !gagalFotoModal && (
                                    <div className="pt-1 flex items-center gap-3">
                                        <img
                                            src={fFotoUrl}
                                            alt="Pratinjau foto"
                                            onError={() => setGagalFotoModal(true)}
                                            className="h-14 w-14 rounded-lg object-cover border border-slate-200"
                                        />
                                        <span className="text-[11px] text-slate-500">Pratinjau foto aktif</span>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-semibold text-slate-700">
                                    Informasi Profil Lengkap (Tampil di Modal)
                                </label>
                                <textarea
                                    rows={5}
                                    value={fBiografi}
                                    onChange={(e) => setFBiografi(e.target.value)}
                                    placeholder="Tuliskan latar belakang pendidikan, riwayat jabatan, dan informasi profil..."
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>

                            <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={fAktif}
                                    onChange={(e) => setFAktif(e.target.checked)}
                                    className="h-4 w-4 accent-[#800000]"
                                />
                                <span>Tampilkan di halaman publik</span>
                            </label>

                            <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setModal({ kind: "closed" })}
                                    className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-lg bg-[#800000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#660000] cursor-pointer"
                                >
                                    {modal.kind === "create" ? "Tambah ke Daftar" : "Simpan Perubahan"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </TataLetakDashboard>
    );
}