import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

type TipeAlert = "success" | "error" | "info";

interface DetailAlert {
  pesan: string;
  judul?: string;
  tipe?: TipeAlert;
}

const EVENT_ALERT = "app:custom-alert";

export function tampilkanAlert(
  pesan: string,
  opsi?: { judul?: string; tipe?: TipeAlert }
) {
  window.dispatchEvent(
    new CustomEvent<DetailAlert>(EVENT_ALERT, {
      detail: {
        pesan,
        judul: opsi?.judul,
        tipe: opsi?.tipe ?? "success",
      },
    })
  );
}

export default function ModalAlert() {
  const [alertData, setAlertData] = useState<DetailAlert | null>(null);
  const [terlihat, setTerlihat] = useState(false);
  const tombolOkRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const tanganiEvent = (e: Event) => {
      const custom = e as CustomEvent<DetailAlert>;
      setAlertData(custom.detail);
      requestAnimationFrame(() => setTerlihat(true));
    };

    window.addEventListener(EVENT_ALERT, tanganiEvent);
    return () => window.removeEventListener(EVENT_ALERT, tanganiEvent);
  }, []);

  const tutupModal = () => {
    setTerlihat(false);
    setTimeout(() => {
      setAlertData(null);
    }, 180);
  };

  useEffect(() => {
    if (!alertData) return;

    const timer = setTimeout(() => {
      tombolOkRef.current?.focus();
    }, 30);

    const tanganiKeyboard = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        tutupModal();
      }
    };

    window.addEventListener("keydown", tanganiKeyboard);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", tanganiKeyboard);
    };
  }, [alertData]);

  if (!alertData) return null;

  const tipe = alertData.tipe ?? "success";
  const judulDefault =
    tipe === "success"
      ? "Berhasil Disimpan"
      : tipe === "error"
        ? "Terjadi Kesalahan"
        : "Informasi";

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-200 ${
        terlihat ? "opacity-100" : "opacity-0"
      }`}
      onClick={tutupModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-alert-judul"
    >
      <div
        className={`relative w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl border border-slate-100 transition-all duration-200 ${
          terlihat ? "scale-100 translate-y-0 opacity-100" : "scale-95 translate-y-2 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={tutupModal}
          className="absolute right-3.5 top-3.5 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
          aria-label="Tutup notifikasi"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center">
          {tipe === "success" && (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/70 text-emerald-600">
              <CheckCircle2 className="w-8 h-8" />
            </div>
          )}
          {tipe === "error" && (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 ring-8 ring-red-50/70 text-red-600">
              <AlertCircle className="w-8 h-8" />
            </div>
          )}
          {tipe === "info" && (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 ring-8 ring-amber-50/70 text-amber-700">
              <Info className="w-8 h-8" />
            </div>
          )}
        </div>

        <h3
          id="modal-alert-judul"
          className="text-lg font-bold text-slate-900 tracking-tight"
        >
          {alertData.judul || judulDefault}
        </h3>

        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          {alertData.pesan}
        </p>

        <button
          ref={tombolOkRef}
          type="button"
          onClick={tutupModal}
          className="mt-6 w-full rounded-xl bg-[#800000] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#660000] focus:outline-none focus:ring-2 focus:ring-[#800000]/40 focus:ring-offset-2 transition-colors cursor-pointer"
        >
          OK, Mengerti
        </button>
      </div>
    </div>
  );
}
