import { useEffect, useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import TataLetakDashboard from "../../layout/dashboard";
import {
  DEFAULT_NAVIGASI,
  navigasiApi,
  type ItemMenuPublik,
  type PengaturanNavigasiData,
} from "../../service/navigasiApi";

export default function NavigasiPublikAdmin() {
  const [form, setForm] = useState<PengaturanNavigasiData>(DEFAULT_NAVIGASI);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pesan, setPesan] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  // Form item menu baru
  const [labelBaru, setLabelBaru] = useState("");
  const [urlBaru, setUrlBaru] = useState("");
  const [tabBaru, setTabBaru] = useState(false);

  useEffect(() => {
    let aktif = true;
    (async () => {
      try {
        setLoading(true);
        const data = await navigasiApi.getAdmin();
        if (aktif) setForm(data);
      } catch {
        if (aktif) {
          setPesan({
            type: "error",
            text: "Belum terhubung ke endpoint /api/v1/navigasi-publik. Menampilkan konfigurasi awal lokal.",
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

  const tambahMenu = () => {
    if (!labelBaru.trim() || !urlBaru.trim()) return;
    const item: ItemMenuPublik = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      label: labelBaru.trim(),
      url: urlBaru.trim(),
      aktif: true,
      buka_tab_baru: tabBaru,
    };
    setForm((prev) => ({ ...prev, menu_items: [...prev.menu_items, item] }));
    setLabelBaru("");
    setUrlBaru("");
    setTabBaru(false);
  };

  const ubahItemMenu = (id: string, patch: Partial<ItemMenuPublik>) => {
    setForm((prev) => ({
      ...prev,
      menu_items: prev.menu_items.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  };

  const hapusItemMenu = (id: string) => {
    setForm((prev) => ({
      ...prev,
      menu_items: prev.menu_items.filter((m) => m.id !== id),
    }));
  };

  const handleSimpan = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      setPesan(null);
      const disimpan = await navigasiApi.updateAdmin(form);
      setForm(disimpan);
      setPesan({ type: "success", text: "Pengaturan Navbar & Footer publik disimpan." });
    } catch (err) {
      setPesan({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal menyimpan pengaturan.",
      });
    } finally {
      setSaving(false);
    }
  };
  const handleUrlBaruChange = (value: string) => {
    setUrlBaru(value);
    const trimmed = value.trim().toLowerCase();
    if (
      trimmed.startsWith("http://") ||
      trimmed.startsWith("https://") ||
      trimmed.startsWith("www.")
    ) {
      setTabBaru(true);
    }
  };
  return (
    <TataLetakDashboard
      judulHalaman="Navbar & Footer Publik"
      subJudul="Atur status aktif/nonaktif dan daftar menu navigasi halaman publik"
    >
      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
          Memuat pengaturan navigasi...
        </div>
      ) : (
        <form onSubmit={handleSimpan} className="space-y-6">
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

          {/* Saklar Aktif / Nonaktif Navbar & Footer */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm cursor-pointer">
              <div>
                <div className="text-sm font-bold text-slate-900">Navbar Publik</div>
                <p className="text-xs text-slate-500">
                  Tampilkan atau sembunyikan bilah navigasi di halaman publik
                </p>
              </div>
              <input
                type="checkbox"
                checked={form.navbar_aktif}
                onChange={(e) => setForm({ ...form, navbar_aktif: e.target.checked })}
                className="h-5 w-5 accent-[#800000]"
              />
            </label>

            <label className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm cursor-pointer">
              <div>
                <div className="text-sm font-bold text-slate-900">Footer Publik</div>
                <p className="text-xs text-slate-500">
                  Tampilkan atau sembunyikan footer di bagian bawah halaman publik
                </p>
              </div>
              <input
                type="checkbox"
                checked={form.footer_aktif}
                onChange={(e) => setForm({ ...form, footer_aktif: e.target.checked })}
                className="h-5 w-5 accent-[#800000]"
              />
            </label>
          </div>

          {/* Identitas & Footer */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Judul Brand
              </label>
              <input
                type="text"
                value={form.brand_judul}
                onChange={(e) => setForm({ ...form, brand_judul: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Subjudul Brand
              </label>
              <input
                type="text"
                value={form.brand_subjudul}
                onChange={(e) => setForm({ ...form, brand_subjudul: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Deskripsi Footer
              </label>
              <input
                type="text"
                value={form.footer_deskripsi}
                onChange={(e) => setForm({ ...form, footer_deskripsi: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Teks Hak Cipta Footer
              </label>
              <input
                type="text"
                value={form.footer_hak_cipta}
                onChange={(e) => setForm({ ...form, footer_hak_cipta: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Kelola Item Menu Navbar */}
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900">Item Menu Navbar</h2>

            <div className="grid grid-cols-1 gap-2.5 rounded-lg bg-slate-50 p-3.5 sm:grid-cols-12">
              <input
                type="text"
                value={labelBaru}
                onChange={(e) => setLabelBaru(e.target.value)}
                placeholder="Label menu (mis. Kalender Akademik)"
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm sm:col-span-4"
              />
              <input
                type="text"
                value={urlBaru}
                onChange={(e) => handleUrlBaruChange(e.target.value)}
                placeholder="URL (/kalender-akademik atau https://...)"
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm sm:col-span-5"
              />
              <label className="flex items-center gap-1.5 px-2 text-xs text-slate-700 sm:col-span-1">
                <input
                  type="checkbox"
                  checked={tabBaru}
                  onChange={(e) => setTabBaru(e.target.checked)}
                />
                <span>Tab</span>
              </label>
              <button
                type="button"
                onClick={tambahMenu}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#800000] px-3 py-2 text-xs font-semibold text-white hover:bg-[#660000] sm:col-span-2"
              >
                <Plus className="h-4 w-4" />
                <span>Tambah</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {form.menu_items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 items-center gap-2 rounded-lg border border-slate-200 p-3 sm:grid-cols-12"
                >
                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) => ubahItemMenu(item.id, { label: e.target.value })}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm sm:col-span-4"
                  />
                  <input
                    type="text"
                    value={item.url}
                    onChange={(e) => ubahItemMenu(item.id, { url: e.target.value })}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm sm:col-span-4"
                  />
                  <label className="flex items-center gap-1.5 text-xs font-medium text-slate-700 sm:col-span-2">
                    <input
                      type="checkbox"
                      checked={item.aktif}
                      onChange={(e) => ubahItemMenu(item.id, { aktif: e.target.checked })}
                      className="accent-[#800000]"
                    />
                    <span>Aktif</span>
                  </label>
                  <label className="flex items-center gap-1.5 text-xs text-slate-600 sm:col-span-1">
                    <input
                      type="checkbox"
                      checked={Boolean(item.buka_tab_baru)}
                      onChange={(e) =>
                        ubahItemMenu(item.id, { buka_tab_baru: e.target.checked })
                      }
                    />
                    <span>Tab</span>
                  </label>
                  <div className="flex justify-end sm:col-span-1">
                    <button
                      type="button"
                      onClick={() => hapusItemMenu(item.id)}
                      className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-700 hover:bg-red-100"
                      aria-label="Hapus menu"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#800000] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#660000] disabled:opacity-50"
            >
              {saving ? "Menyimpan..." : "Simpan Pengaturan"}
            </button>
          </div>
        </form>
      )}
    </TataLetakDashboard>
  );
}