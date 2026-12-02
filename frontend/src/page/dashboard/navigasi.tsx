import { useEffect, useState, type FormEvent, } from "react";
import {
  Move,
  Plus,
  PlusSquare,
  SquarePen,
  Trash2,
  X,
} from "lucide-react";
import TataLetakDashboard from "../../layout/dashboard";
import { tampilkanAlert } from "../../komponen/ModalAlert";
import { gunakanAutentikasi } from "../../konteks/KonteksAutentikasi";
import {
  DEFAULT_NAVIGASI,
  navigasiApi,
  type FooterKampusItem,
  type FooterLinkItem,
  type ItemMenuPublik,
  type PengaturanNavigasiData,
  type SubMenuPublik,
  type SubSubMenuPublik,
} from "../../service/navigasiApi";

type ModalMode =
  | { kind: "closed" }
  | { kind: "create-menu" }
  | { kind: "edit-menu"; menu: ItemMenuPublik }
  | { kind: "create-submenu"; parentMenu: ItemMenuPublik }
  | { kind: "edit-submenu"; parentMenu: ItemMenuPublik; sub: SubMenuPublik }
  | { kind: "create-subsubmenu"; parentMenu: ItemMenuPublik; parentSub: SubMenuPublik }
  | {
      kind: "edit-subsubmenu";
      parentMenu: ItemMenuPublik;
      parentSub: SubMenuPublik;
      subsub: SubSubMenuPublik;
    };
function formatWaktuSekarang(): string {
  const now = new Date();
  const bulan = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(now.getDate())} ${bulan[now.getMonth()]} ${now.getFullYear()} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

export default function NavigasiPublikAdmin() {
  const { pengguna } = gunakanAutentikasi();
  const [form, setForm] = useState<PengaturanNavigasiData>(DEFAULT_NAVIGASI);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pesan, setPesan] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const [fEmailFooter, setFEmailFooter] = useState(
    form.footer_email ?? DEFAULT_NAVIGASI.footer_email ?? ""
  );
  const [fKampusNama, setFKampusNama] = useState("");
  const [fKampusAlamat, setFKampusAlamat] = useState("");

  const [footerKategori, setFooterKategori] = useState<
    "footer_kontak" | "footer_user_links" | "footer_link_terkait"
  >("footer_link_terkait");
  const [fFooterLabel, setFFooterLabel] = useState("");
  const [fFooterTipe, setFFooterTipe] = useState<"internal" | "external">("external");
  const [fFooterUrl, setFFooterUrl] = useState("");

  useEffect(() => {
    setFEmailFooter(form.footer_email ?? DEFAULT_NAVIGASI.footer_email ?? "");
  }, [form.footer_email]);

  const tambahKampusFooter = () => {
    if (!fKampusNama.trim() || !fKampusAlamat.trim()) return;
    const itemBaru: FooterKampusItem = {
      id: `kampus-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      nama: fKampusNama.trim(),
      alamat: fKampusAlamat.trim(),
      aktif: true,
    };
    setForm((prev) => ({
      ...prev,
      footer_email: fEmailFooter.trim(),
      footer_kampus: [...(prev.footer_kampus ?? []), itemBaru],
    }));
    setFKampusNama("");
    setFKampusAlamat("");
  };

  const hapusKampusFooter = (id: string) => {
    setForm((prev) => ({
      ...prev,
      footer_kampus: (prev.footer_kampus ?? []).filter((k) => k.id !== id),
    }));
  };

  const tambahLinkFooter = () => {
    if (!fFooterLabel.trim() || !fFooterUrl.trim()) return;
    const linkBaru: FooterLinkItem = {
      id: `flink-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      label: fFooterLabel.trim(),
      url: fFooterUrl.trim(),
      tipe_link: fFooterTipe,
      aktif: true,
    };
    setForm((prev) => ({
      ...prev,
      [footerKategori]: [...(prev[footerKategori] ?? []), linkBaru],
    }));
    setFFooterLabel("");
    setFFooterUrl("");
  };

  const hapusLinkFooter = (
    kategori: "footer_kontak" | "footer_user_links" | "footer_link_terkait",
    id: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [kategori]: (prev[kategori] ?? []).filter((item) => item.id !== id),
    }));
  };

  // State Modal Form Menu / Submenu
  const [modal, setModal] = useState<ModalMode>({ kind: "closed" });
  const [fLabel, setFLabel] = useState("");
  const [fMemilikiSubmenu, setFMemilikiSubmenu] = useState(false);
  const [fTipeLink, setFTipeLink] = useState<"internal" | "external">("internal");
  const [fUrl, setFUrl] = useState("");
  const [fAktif, setFAktif] = useState(true);

  // State Drag & Drop Urutan
  const [dragItem, setDragItem] = useState<
    | { type: "menu"; index: number }
    | { type: "sub"; parentId: string; index: number }
    | { type: "subsub"; parentMenuId: string; parentSubId: string; index: number }
    | null
  >(null);

  useEffect(() => {
    let aktif = true;
    (async () => {
      try {
        setLoading(true);
        const data = await navigasiApi.getAdmin();
        if (aktif) setForm(data);
      } catch (err) {
        if (aktif) {
          setPesan({
            type: "error",
            text:
              err instanceof Error
                ? err.message
                : "Gagal memuat pengaturan navigasi.",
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

  const bukaModalTambahMenu = () => {
    setFLabel("");
    setFMemilikiSubmenu(false);
    setFTipeLink("internal");
    setFUrl("");
    setFAktif(true);
    setModal({ kind: "create-menu" });
  };

  const bukaModalEditMenu = (menu: ItemMenuPublik) => {
    setFLabel(menu.label);
    setFMemilikiSubmenu(menu.memiliki_submenu || menu.children.length > 0);
    setFTipeLink(menu.tipe_link || "internal");
    setFUrl(menu.url || "");
    setFAktif(menu.aktif);
    setModal({ kind: "edit-menu", menu });
  };

  const bukaModalTambahSubmenu = (parentMenu: ItemMenuPublik) => {
    setFLabel("");
    setFMemilikiSubmenu(false);
    setFTipeLink("internal");
    setFUrl("");
    setFAktif(true);
    setModal({ kind: "create-submenu", parentMenu });
  };

  const bukaModalEditSubmenu = (parentMenu: ItemMenuPublik, sub: SubMenuPublik) => {
    setFLabel(sub.label);
    setFMemilikiSubmenu(Boolean(sub.memiliki_submenu) || (sub.children?.length ?? 0) > 0);
    setFTipeLink(sub.tipe_link || "internal");
    setFUrl(sub.url || "");
    setFAktif(sub.aktif);
    setModal({ kind: "edit-submenu", parentMenu, sub });
  };

  const bukaModalTambahSubSubmenu = (
    parentMenu: ItemMenuPublik,
    parentSub: SubMenuPublik
  ) => {
    setFLabel("");
    setFMemilikiSubmenu(false);
    setFTipeLink("internal");
    setFUrl("");
    setFAktif(true);
    setModal({ kind: "create-subsubmenu", parentMenu, parentSub });
  };

  const bukaModalEditSubSubmenu = (
    parentMenu: ItemMenuPublik,
    parentSub: SubMenuPublik,
    subsub: SubSubMenuPublik
  ) => {
    setFLabel(subsub.label);
    setFMemilikiSubmenu(false);
    setFTipeLink(subsub.tipe_link || "internal");
    setFUrl(subsub.url || "");
    setFAktif(subsub.aktif);
    setModal({ kind: "edit-subsubmenu", parentMenu, parentSub, subsub });
  };

  const simpanModal = (e: FormEvent) => {
    e.preventDefault();
    if (!fLabel.trim()) return;

    const isSubSubmenuForm =
      modal.kind === "create-subsubmenu" || modal.kind === "edit-subsubmenu";
    const needLink = isSubSubmenuForm || !fMemilikiSubmenu;
    if (needLink && !fUrl.trim()) return;

    const pembuat = pengguna?.nama || pengguna?.email || "admin";
    const waktu = formatWaktuSekarang();
    const cleanedUrl = needLink ? fUrl.trim() : fUrl.trim();

    if (modal.kind === "create-menu") {
      const baru: ItemMenuPublik = {
        id: `menu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        label: fLabel.trim(),
        memiliki_submenu: fMemilikiSubmenu,
        tipe_link: fTipeLink,
        url: cleanedUrl,
        aktif: fAktif,
        buka_tab_baru: false,
        dibuat_oleh: pembuat,
        dibuat_pada: waktu,
        children: [],
      };
      setForm((prev) => ({ ...prev, menu_items: [...prev.menu_items, baru] }));
    } else if (modal.kind === "edit-menu") {
      setForm((prev) => ({
        ...prev,
        menu_items: prev.menu_items.map((m) =>
          m.id === modal.menu.id
            ? {
              ...m,
              label: fLabel.trim(),
              memiliki_submenu: fMemilikiSubmenu,
              tipe_link: fTipeLink,
              url: cleanedUrl,
              aktif: fAktif,
              buka_tab_baru: fTipeLink === "external",
            }
            : m
        ),
      }));
    } else if (modal.kind === "create-submenu") {
      const subBaru: SubMenuPublik = {
        id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        label: fLabel.trim(),
        memiliki_submenu: fMemilikiSubmenu,
        tipe_link: fTipeLink,
        url: cleanedUrl,
        aktif: fAktif,
        buka_tab_baru: fTipeLink === "external",
        dibuat_oleh: pembuat,
        dibuat_pada: waktu,
        children: [],
      };
      setForm((prev) => ({
        ...prev,
        menu_items: prev.menu_items.map((m) =>
          m.id === modal.parentMenu.id
            ? {
              ...m,
              memiliki_submenu: true,
              children: [...m.children, subBaru],
            }
            : m
        ),
      }));
    } else if (modal.kind === "edit-submenu") {
      setForm((prev) => ({
        ...prev,
        menu_items: prev.menu_items.map((m) =>
          m.id === modal.parentMenu.id
            ? {
              ...m,
              children: m.children.map((s) =>
                s.id === modal.sub.id
                  ? {
                    ...s,
                    label: fLabel.trim(),
                    memiliki_submenu: fMemilikiSubmenu,
                    tipe_link: fTipeLink,
                    url: cleanedUrl,
                    aktif: fAktif,
                    buka_tab_baru: fTipeLink === "external",
                  }
                  : s
              ),
            }
            : m
        ),
      }));
    } else if (modal.kind === "create-subsubmenu") {
      const subSubBaru: SubSubMenuPublik = {
        id: `subsub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        label: fLabel.trim(),
        tipe_link: fTipeLink,
        url: cleanedUrl,
        aktif: fAktif,
        buka_tab_baru: fTipeLink === "external",
        dibuat_oleh: pembuat,
        dibuat_pada: waktu,
      };
      setForm((prev) => ({
        ...prev,
        menu_items: prev.menu_items.map((m) =>
          m.id === modal.parentMenu.id
            ? {
              ...m,
              children: m.children.map((s) =>
                s.id === modal.parentSub.id
                  ? {
                    ...s,
                    memiliki_submenu: true,
                    children: [...(s.children ?? []), subSubBaru],
                  }
                  : s
              ),
            }
            : m
        ),
      }));
    } else if (modal.kind === "edit-subsubmenu") {
      setForm((prev) => ({
        ...prev,
        menu_items: prev.menu_items.map((m) =>
          m.id === modal.parentMenu.id
            ? {
              ...m,
              children: m.children.map((s) =>
                s.id === modal.parentSub.id
                  ? {
                    ...s,
                    children: (s.children ?? []).map((ss) =>
                      ss.id === modal.subsub.id
                        ? {
                          ...ss,
                          label: fLabel.trim(),
                          tipe_link: fTipeLink,
                          url: cleanedUrl,
                          aktif: fAktif,
                          buka_tab_baru: fTipeLink === "external",
                        }
                        : ss
                    ),
                  }
                  : s
              ),
            }
            : m
        ),
      }));
    }

    setModal({ kind: "closed" });
  };

  const hapusMenu = (menuId: string) => {
    setForm((prev) => ({
      ...prev,
      menu_items: prev.menu_items.filter((m) => m.id !== menuId),
    }));
  };

  const hapusSubmenu = (parentId: string, subId: string) => {
    setForm((prev) => ({
      ...prev,
      menu_items: prev.menu_items.map((m) =>
        m.id === parentId
          ? { ...m, children: m.children.filter((s) => s.id !== subId) }
          : m
      ),
    }));
  };

  const hapusSubSubmenu = (parentMenuId: string, parentSubId: string, subsubId: string) => {
    setForm((prev) => ({
      ...prev,
      menu_items: prev.menu_items.map((m) =>
        m.id === parentMenuId
          ? {
            ...m,
            children: m.children.map((s) =>
              s.id === parentSubId
                ? {
                  ...s,
                  children: (s.children ?? []).filter((ss) => ss.id !== subsubId),
                }
                : s
            ),
          }
          : m
      ),
    }));
  };

  // Reorder Menu Utama via Drag & Drop
  const handleDropMenu = (targetIndex: number) => {
    if (!dragItem || dragItem.type !== "menu" || dragItem.index === targetIndex) {
      setDragItem(null);
      return;
    }
    setForm((prev) => {
      const copy = [...prev.menu_items];
      const [moved] = copy.splice(dragItem.index, 1);
      copy.splice(targetIndex, 0, moved);
      return { ...prev, menu_items: copy };
    });
    setDragItem(null);
  };

  // Reorder Submenu di dalam Menu Utama yang sama
  const handleDropSubmenu = (parentId: string, targetIndex: number) => {
    if (
      !dragItem ||
      dragItem.type !== "sub" ||
      dragItem.parentId !== parentId ||
      dragItem.index === targetIndex
    ) {
      setDragItem(null);
      return;
    }
    setForm((prev) => ({
      ...prev,
      menu_items: prev.menu_items.map((m) => {
        if (m.id !== parentId) return m;
        const subs = [...m.children];
        const [moved] = subs.splice(dragItem.index, 1);
        subs.splice(targetIndex, 0, moved);
        return { ...m, children: subs };
      }),
    }));
    setDragItem(null);
  };

  // Reorder Sub-Submenu di dalam Submenu yang sama
  const handleDropSubSubmenu = (
    parentMenuId: string,
    parentSubId: string,
    targetIndex: number
  ) => {
    if (
      !dragItem ||
      dragItem.type !== "subsub" ||
      dragItem.parentMenuId !== parentMenuId ||
      dragItem.parentSubId !== parentSubId ||
      dragItem.index === targetIndex
    ) {
      setDragItem(null);
      return;
    }
    setForm((prev) => ({
      ...prev,
      menu_items: prev.menu_items.map((m) => {
        if (m.id !== parentMenuId) return m;
        return {
          ...m,
          children: m.children.map((s) => {
            if (s.id !== parentSubId) return s;
            const list = [...(s.children ?? [])];
            const [moved] = list.splice(dragItem.index, 1);
            list.splice(targetIndex, 0, moved);
            return { ...s, children: list };
          }),
        };
      }),
    }));
    setDragItem(null);
  };

  const handleSimpanSemua = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      setPesan(null);
      const disimpan = await navigasiApi.updateAdmin(form);
      setForm(disimpan);
      const msg = "Pengaturan Navbar & Footer publik berhasil disimpan.";
      setPesan({ type: "success", text: msg });
      tampilkanAlert(msg);
    } catch (err) {
      setPesan({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal menyimpan pengaturan.",
      });
    } finally {
      setSaving(false);
    }
  };

  const isSubSubmenuModal =
    modal.kind === "create-subsubmenu" || modal.kind === "edit-subsubmenu";

  return (
    <TataLetakDashboard
      judulHalaman="Navbar & Footer Publik"
      subJudul="Atur status aktif/nonaktif, struktur menu dropdown, dan urutan navigasi publik"
    >
      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
          Memuat pengaturan navigasi...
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

          {/* Identitas Brand & Footer */}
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

          {/* Daftar Menu & Submenu (Seperti Referensi CMS) */}
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
              <div>
                <h2 className="text-sm font-bold text-slate-900">Daftar Menu Navbar</h2>
                <p className="text-xs text-slate-500">
                  Seret ikon panah empat arah untuk mengatur urutan tampil di halaman publik
                </p>
              </div>
              <button
                type="button"
                onClick={bukaModalTambahMenu}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#800000] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#660000] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Tambah Menu</span>
              </button>
            </div>

            <div className="w-full">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="w-10 px-2 sm:px-3 py-3"></th>
                    <th className="px-2 sm:px-4 py-3">Nama</th>
                    <th className="w-20 sm:w-24 px-2 sm:px-3 py-3">Status</th>
                    <th className="hidden xl:table-cell w-28 px-3 py-3">Dibuat Oleh</th>
                    <th className="hidden xl:table-cell w-40 px-3 py-3">Dibuat Pada</th>
                    <th className="w-28 sm:w-32 px-2 sm:px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {form.menu_items.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-xs text-slate-500">
                        Belum ada item menu. Klik tombol <strong>+ Tambah Menu</strong> untuk memulai.
                      </td>
                    </tr>
                  ) : (
                    form.menu_items.map((menu, mIdx) => {
                      const canHaveSubmenu =
                        menu.memiliki_submenu || menu.children.length > 0;

                      return (
                        <>
                          {/* Baris Menu Utama */}
                          <tr
                            key={menu.id}
                            draggable
                            onDragStart={() => setDragItem({ type: "menu", index: mIdx })}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => handleDropMenu(mIdx)}
                            className="bg-white hover:bg-slate-50/80 transition-colors"
                          >
                            <td className="px-2 sm:px-3 py-3.5 text-slate-500">
                              <span
                                title="Seret untuk mengubah urutan menu"
                                className="inline-flex cursor-grab items-center justify-center rounded p-1 hover:bg-slate-100 active:cursor-grabbing"
                              >
                                <Move className="h-4 w-4" />
                              </span>
                            </td>
                            <td className="px-2 sm:px-4 py-3.5 min-w-0">
                              <div className="font-semibold text-slate-900 break-words">{menu.label}</div>
                              {!canHaveSubmenu && menu.url && (
                                <div
                                  title={menu.url}
                                  className="text-[11px] text-slate-400 truncate"
                                >
                                  [{menu.tipe_link === "external" ? "External" : "Internal"}]{" "}
                                  {menu.url}
                                </div>
                              )}
                            </td>
                            <td className="px-2 sm:px-3 py-3.5">
                              <span
                                className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${menu.aktif
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-slate-100 text-slate-500"
                                  }`}
                              >
                                {menu.aktif ? "Aktif" : "Nonaktif"}
                              </span>
                            </td>
                            <td className="hidden xl:table-cell px-3 py-3.5 text-xs text-slate-600 truncate">
                              {menu.dibuat_oleh || "admin"}
                            </td>
                            <td className="hidden xl:table-cell px-3 py-3.5 text-xs text-slate-600 truncate">
                              {menu.dibuat_pada || "-"}
                            </td>
                            <td className="px-2 sm:px-4 py-3.5">
                              <div className="flex items-center justify-end gap-1">
                                {canHaveSubmenu && (
                                  <button
                                    type="button"
                                    onClick={() => bukaModalTambahSubmenu(menu)}
                                    title="Tambah Sub Menu"
                                    className="rounded p-1.5 text-slate-700 hover:bg-slate-100 cursor-pointer"
                                  >
                                    <PlusSquare className="h-4 w-4" />
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => bukaModalEditMenu(menu)}
                                  title="Ubah Menu"
                                  className="rounded p-1.5 text-slate-700 hover:bg-slate-100 cursor-pointer"
                                >
                                  <SquarePen className="h-4 w-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => hapusMenu(menu.id)}
                                  title="Hapus Menu"
                                  className="rounded p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>

                          {/* Baris Sub Menu (Menjorok ke kanan di bawah menu induk) */}
                          {menu.children.map((sub, sIdx) => (
                            <>
                              <tr
                                key={sub.id}
                                draggable
                                onDragStart={() =>
                                  setDragItem({ type: "sub", parentId: menu.id, index: sIdx })
                                }
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={() => handleDropSubmenu(menu.id, sIdx)}
                                className="bg-slate-50/40 hover:bg-slate-50 transition-colors"
                              >
                                <td className="px-2 sm:px-3 py-3 text-slate-400">
                                  <span
                                    title="Seret untuk mengubah urutan sub menu"
                                    className="inline-flex cursor-grab items-center justify-center rounded p-1 hover:bg-slate-200/70 active:cursor-grabbing"
                                  >
                                    <Move className="h-4 w-4" />
                                  </span>
                                </td>
                                <td className="py-3 pr-2 sm:pr-4 pl-6 sm:pl-9 min-w-0">
                                  <div className="font-medium text-slate-800 break-words">{sub.label}</div>
                                  <div
                                    title={sub.url || undefined}
                                    className="text-[11px] text-slate-400 truncate"
                                  >
                                    {sub.url
                                      ? `[${sub.tipe_link === "external" ? "External" : "Internal"}] ${sub.url}`
                                      : "[Sub-Sub Menu]"}
                                  </div>
                                </td>
                                <td className="px-2 sm:px-3 py-3">
                                  <span
                                    className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${sub.aktif
                                      ? "bg-emerald-50 text-emerald-700"
                                      : "bg-slate-100 text-slate-500"
                                      }`}
                                  >
                                    {sub.aktif ? "Aktif" : "Nonaktif"}
                                  </span>
                                </td>
                                <td className="hidden xl:table-cell px-3 py-3 text-xs text-slate-600 truncate">
                                  {sub.dibuat_oleh || "admin"}
                                </td>
                                <td className="hidden xl:table-cell px-3 py-3 text-xs text-slate-600 truncate">
                                  {sub.dibuat_pada || "-"}
                                </td>
                                <td className="px-2 sm:px-4 py-3">
                                  <div className="flex items-center justify-end gap-1">
                                    <button
                                      type="button"
                                      onClick={() => bukaModalTambahSubSubmenu(menu, sub)}
                                      title="Tambah Sub-Sub Menu"
                                      className="rounded p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer"
                                    >
                                      <PlusSquare className="h-4 w-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => bukaModalEditSubmenu(menu, sub)}
                                      title="Ubah Sub Menu"
                                      className="rounded p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer"
                                    >
                                      <SquarePen className="h-4 w-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => hapusSubmenu(menu.id, sub.id)}
                                      title="Hapus Sub Menu"
                                      className="rounded p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>

                              {/* Baris Sub-Sub Menu (Level 3, menjorok lebih dalam) */}
                              {(sub.children ?? []).map((subsub, ssIdx) => (
                                <tr
                                  key={subsub.id}
                                  draggable
                                  onDragStart={() =>
                                    setDragItem({
                                      type: "subsub",
                                      parentMenuId: menu.id,
                                      parentSubId: sub.id,
                                      index: ssIdx,
                                    })
                                  }
                                  onDragOver={(e) => e.preventDefault()}
                                  onDrop={() => handleDropSubSubmenu(menu.id, sub.id, ssIdx)}
                                  className="bg-slate-100/40 hover:bg-slate-100/70 transition-colors"
                                >
                                  <td className="px-2 sm:px-3 py-2.5 text-slate-400">
                                    <span
                                      title="Seret untuk mengubah urutan sub-sub menu"
                                      className="inline-flex cursor-grab items-center justify-center rounded p-1 hover:bg-slate-200/70 active:cursor-grabbing"
                                    >
                                      <Move className="h-3.5 w-3.5" />
                                    </span>
                                  </td>
                                  <td className="py-2.5 pr-2 sm:pr-4 pl-10 sm:pl-14 min-w-0">
                                    <div className="flex items-center gap-1.5 font-medium text-slate-700 break-words">
                                      <span className="text-slate-400 shrink-0">↳</span>
                                      <span>{subsub.label}</span>
                                    </div>
                                    <div
                                      title={subsub.url}
                                      className="text-[11px] text-slate-400 pl-4 truncate"
                                    >
                                      [{subsub.tipe_link === "external" ? "External" : "Internal"}]{" "}
                                      {subsub.url}
                                    </div>
                                  </td>
                                  <td className="px-2 sm:px-3 py-2.5">
                                    <span
                                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${subsub.aktif
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-slate-100 text-slate-500"
                                        }`}
                                    >
                                      {subsub.aktif ? "Aktif" : "Nonaktif"}
                                    </span>
                                  </td>
                                  <td className="hidden xl:table-cell px-3 py-2.5 text-xs text-slate-600 truncate">
                                    {subsub.dibuat_oleh || "admin"}
                                  </td>
                                  <td className="hidden xl:table-cell px-3 py-2.5 text-xs text-slate-600 truncate">
                                    {subsub.dibuat_pada || "-"}
                                  </td>
                                  <td className="px-2 sm:px-4 py-2.5">
                                    <div className="flex items-center justify-end gap-1">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          bukaModalEditSubSubmenu(menu, sub, subsub)
                                        }
                                        title="Ubah Sub-Sub Menu"
                                        className="rounded p-1.5 text-slate-700 hover:bg-slate-200/70 cursor-pointer"
                                      >
                                        <SquarePen className="h-4 w-4" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          hapusSubSubmenu(menu.id, sub.id, subsub.id)
                                        }
                                        title="Hapus Sub-Sub Menu"
                                        className="rounded p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </>
                          ))}
                        </>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
          {/* Kelola Info Kampus, Email & Link Footer */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Info Kampus & Email */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Info Kampus & Email Footer
                </h2>
                <p className="text-xs text-slate-500">
                  Atur alamat kampus dan email resmi yang tampil di kolom kiri footer
                </p>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Email Resmi
                </label>
                <input
                  type="text"
                  value={fEmailFooter}
                  onChange={(e) => {
                    setFEmailFooter(e.target.value);
                    setForm((prev) => ({ ...prev, footer_email: e.target.value }));
                  }}
                  placeholder="humas@unpam.ac.id"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  value={fKampusNama}
                  onChange={(e) => setFKampusNama(e.target.value)}
                  placeholder="Nama Kampus (mis. Kampus Pusat)"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={fKampusAlamat}
                  onChange={(e) => setFKampusAlamat(e.target.value)}
                  placeholder="Alamat lengkap kampus"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <button
                type="button"
                onClick={tambahKampusFooter}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-900 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Info Kampus</span>
              </button>

              <div className="divide-y divide-slate-100 rounded-lg border border-slate-200">
                {(form.footer_kampus ?? []).map((k) => (
                  <div
                    key={k.id}
                    className="flex items-start justify-between gap-3 px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-slate-800">{k.nama}</div>
                      <div className="text-slate-500">{k.alamat}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => hapusKampusFooter(k.id)}
                      title="Hapus Kampus"
                      className="rounded p-1 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Kelola Link Footer (KONTAK, USER, LINK TERKAIT) */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <div>
                <h2 className="text-sm font-bold text-slate-900">Kelola Link Footer</h2>
                <p className="text-xs text-slate-500">
                  Tambah atau hapus tautan pada bagian KONTAK, USER, maupun LINK TERKAIT
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <select
                  value={footerKategori}
                  onChange={(e) =>
                    setFooterKategori(
                      e.target.value as
                      | "footer_kontak"
                      | "footer_user_links"
                      | "footer_link_terkait"
                    )
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                >
                  <option value="footer_kontak">KONTAK</option>
                  <option value="footer_user_links">USER</option>
                  <option value="footer_link_terkait">LINK TERKAIT</option>
                </select>

                <select
                  value={fFooterTipe}
                  onChange={(e) =>
                    setFFooterTipe(e.target.value as "internal" | "external")
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                >
                  <option value="external">External URL</option>
                  <option value="internal">Internal Route</option>
                </select>

                <input
                  type="text"
                  value={fFooterLabel}
                  onChange={(e) => setFFooterLabel(e.target.value)}
                  placeholder="Label link (mis. PMB atau Event)"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />

                <input
                  type="text"
                  value={fFooterUrl}
                  onChange={(e) => setFFooterUrl(e.target.value)}
                  placeholder="URL / Path (mis. https://pmb.unpam.ac.id atau /dosen)"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <button
                type="button"
                onClick={tambahLinkFooter}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#800000] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#660000] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah Link Footer</span>
              </button>

              <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 rounded-lg border border-slate-200">
                {(["footer_kontak", "footer_user_links", "footer_link_terkait"] as const).map(
                  (kat) => {
                    const judulKat =
                      kat === "footer_kontak"
                        ? "KONTAK"
                        : kat === "footer_user_links"
                          ? "USER"
                          : "LINK TERKAIT";
                    return (form[kat] ?? []).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-2 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="mr-2 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                            {judulKat}
                          </span>
                          <span className="font-semibold text-slate-800">{item.label}</span>
                          <span className="ml-2 text-slate-400 truncate">{item.url}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => hapusLinkFooter(kat, item.id)}
                          title="Hapus Link"
                          className="rounded p-1 text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ));
                  }
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#800000] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#660000] disabled:opacity-50 cursor-pointer"
            >
              {saving ? "Menyimpan..." : "Simpan Pengaturan"}
            </button>
          </div>
        </form>
      )}

      {/* MODAL BUAT / UBAH MENU & SUB MENU (Sesuai Gambar Kedua & Ketiga) */}
      {modal.kind !== "closed" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {modal.kind === "create-menu" && "Buat Menu"}
                  {modal.kind === "edit-menu" && "Ubah Menu"}
                  {modal.kind === "create-submenu" &&
                    `Buat Sub Menu — ${modal.parentMenu.label}`}
                  {modal.kind === "edit-submenu" &&
                    `Ubah Sub Menu — ${modal.parentMenu.label}`}
                  {modal.kind === "create-subsubmenu" &&
                    `Buat Sub-Sub Menu — ${modal.parentSub.label}`}
                  {modal.kind === "edit-subsubmenu" &&
                    `Ubah Sub-Sub Menu — ${modal.parentSub.label}`}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModal({ kind: "closed" })}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={simpanModal} className="space-y-5">
              {/* Input Nama Menu */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Nama Menu <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fLabel}
                  onChange={(e) => setFLabel(e.target.value)}
                  placeholder="Contoh: PROFIL atau SAMBUTAN KAPRODI"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#800000] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Pilihan Memiliki Sub Menu? (Untuk Menu Utama & Sub Menu) */}
                {!isSubSubmenuModal && (
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-700">
                      Memiliki Sub Menu? <span className="text-red-600">*</span>
                    </label>
                    <div className="flex items-center gap-5 pt-1 text-sm text-slate-700">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="memiliki_submenu"
                          checked={fMemilikiSubmenu === true}
                          onChange={() => setFMemilikiSubmenu(true)}
                          className="accent-[#800000]"
                        />
                        <span>Ya</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="memiliki_submenu"
                          checked={fMemilikiSubmenu === false}
                          onChange={() => setFMemilikiSubmenu(false)}
                          className="accent-[#800000]"
                        />
                        <span>Tidak</span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Form Link Internal / External (Muncul jika bukan parent dropdown) */}
                {(isSubSubmenuModal || !fMemilikiSubmenu) && (
                  <div className={isSubSubmenuModal ? "sm:col-span-2" : ""}>
                    <label className="mb-2 block text-xs font-semibold text-slate-700">
                      Link <span className="text-red-600">*</span>
                    </label>
                    <div className="mb-2.5 flex items-center gap-5 text-sm text-slate-700">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="tipe_link"
                          checked={fTipeLink === "internal"}
                          onChange={() => setFTipeLink("internal")}
                          className="accent-[#800000]"
                        />
                        <span>Internal</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="tipe_link"
                          checked={fTipeLink === "external"}
                          onChange={() => setFTipeLink("external")}
                          className="accent-[#800000]"
                        />
                        <span>External</span>
                      </label>
                    </div>
                    <input
                      type="text"
                      required
                      value={fUrl}
                      onChange={(e) => setFUrl(e.target.value)}
                      placeholder={
                        fTipeLink === "internal"
                          ? "Path halaman internal (mis. /dosen atau /peta-kurikulum)"
                          : "Link website eksternal (mis. https://unpam.ac.id)"
                      }
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#800000] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Status Aktif */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Status
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={fAktif}
                    onChange={(e) => setFAktif(e.target.checked)}
                    className="h-4 w-4 accent-[#800000]"
                  />
                  <span>Aktif</span>
                </label>
              </div>

              {/* Tombol Simpan Modal */}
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
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#800000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#660000] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>
                    {modal.kind === "create-menu" && "Buat Menu Baru"}
                    {modal.kind === "edit-menu" && "Simpan Perubahan"}
                    {modal.kind === "create-submenu" && "Buat Sub Menu Baru"}
                    {modal.kind === "edit-submenu" && "Simpan Perubahan"}
                    {modal.kind === "create-subsubmenu" && "Buat Sub-Sub Menu Baru"}
                    {modal.kind === "edit-subsubmenu" && "Simpan Perubahan"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </TataLetakDashboard>
  );
}