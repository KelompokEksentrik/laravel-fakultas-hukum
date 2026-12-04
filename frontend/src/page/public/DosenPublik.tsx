import { useEffect, useState } from 'react';
import './DosenPublik.css';
import NavbarPublic from '../../layout/navbarpublic';

interface DosenPublikItem {
    id: number;
    nama: string;
    nidn_nuptk: string | null;
    kepakaran: string | null;
    foto_url: string | null;
    link_scholar: string | null;
    link_sinta: string | null;
    link_pddikti: string | null;
    link_scopus: string | null;
}

interface MetaPaginasi {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
}

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1';

function FotoKartuDosen({ nama, fotoUrl }: { nama: string; fotoUrl: string | null }) {
    const [gagalMuat, setGagalMuat] = useState(false);
    const urlBersih = (fotoUrl || '').trim();

    useEffect(() => {
        setGagalMuat(false);
    }, [urlBersih]);

    if (!urlBersih || gagalMuat) {
        return (
            <div
                aria-label={`Foto ${nama}`}
                style={{
                    position: 'relative',
                    zIndex: 2,
                    width: '156px',
                    height: '182px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingTop: '14px',
                    opacity: 0.95,
                    boxSizing: 'border-box',
                }}
            >
                <div
                    style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '50%',
                        background: '#ffffff',
                        marginBottom: '8px',
                        flexShrink: 0,
                        boxSizing: 'border-box',
                    }}
                />
                <div
                    style={{
                        width: '86px',
                        height: '42px',
                        borderRadius: '42px 42px 10px 10px',
                        background: '#ffffff',
                        flexShrink: 0,
                        boxSizing: 'border-box',
                    }}
                />
            </div>
        );
    }

    return (
        <img
            src={urlBersih}
            alt={nama}
            className="dosen-photo"
            loading="lazy"
            decoding="async"
            onError={() => setGagalMuat(true)}
        />
    );
}

export default function DosenPublik() {
    const [daftarDosen, setDaftarDosen] = useState<DosenPublikItem[]>([]);
    const [meta, setMeta] = useState<MetaPaginasi>({
        current_page: 1,
        last_page: 1,
        per_page: 12,
        total: 0,
        from: 0,
        to: 0,
    });
    const [halaman, setHalaman] = useState(1);
    const [pencarian, setPencarian] = useState('');
    const [memuat, setMemuat] = useState(true);

    useEffect(() => {
        const controller = new AbortController();
        const timer = setTimeout(async () => {
            setMemuat(true);
            try {
                const url = new URL(`${API_BASE}/publik/dosen`);
                url.searchParams.set('page', String(halaman));
                url.searchParams.set('per_page', '12');
                if (pencarian.trim()) {
                    url.searchParams.set('search', pencarian.trim());
                }

                const res = await fetch(url.toString(), {
                    headers: { Accept: 'application/json' },
                    signal: controller.signal,
                });
                const json = await res.json();
                if (res.ok) {
                    setDaftarDosen(json.data || []);
                    if (json.meta) setMeta(json.meta);
                }
            } catch (err: any) {
                if (err.name !== 'AbortError') {
                    console.error('Gagal memuat daftar dosen:', err);
                }
            } finally {
                setMemuat(false);
            }
        }, 250);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [halaman, pencarian]);

    const daftarHalaman = (): (number | '...')[] => {
        const { current_page, last_page } = meta;
        if (last_page <= 7) {
            return Array.from({ length: last_page }, (_, i) => i + 1);
        }
        if (current_page <= 4) {
            return [1, 2, 3, 4, 5, '...', last_page];
        }
        if (current_page >= last_page - 3) {
            return [1, '...', last_page - 4, last_page - 3, last_page - 2, last_page - 1, last_page];
        }
        return [1, '...', current_page - 1, current_page, current_page + 1, '...', last_page];
    };

    return (
        <NavbarPublic>
            <div className="min-h-screen bg-white">
                {/* Konten Utama (Sesuai Slicing dosen.html) */}
                <div className="dosen-page-container">
                    {/* Search Bar */}
                    <div className="search-wrapper">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                setHalaman(1);
                            }}
                            className="search-box"
                        >
                            <span className="search-icon">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="11" cy="11" r="8" />
                                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                            </span>
                            <input
                                type="text"
                                value={pencarian}
                                onChange={(e) => {
                                    setPencarian(e.target.value);
                                    setHalaman(1);
                                }}
                                className="search-input"
                                placeholder="Cari Nama Dosen atau NIDN"
                                aria-label="Cari Nama Dosen"
                            />
                        </form>
                    </div>

                    {/* Grid Kartu Dosen */}
                    <div className="dosen-grid">
                        {memuat ? (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '48px 20px', color: '#800000' }}>
                                Memuat data dosen...
                            </div>
                        ) : daftarDosen.length === 0 ? (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '48px 20px' }}>
                                <div style={{ fontSize: '18px', fontWeight: 700, color: '#800000', marginBottom: '6px' }}>
                                    Dosen Tidak Ditemukan
                                </div>
                                <div style={{ fontSize: '14px', color: '#71717a' }}>
                                    Coba gunakan kata kunci nama, NIDN, atau bidang kepakaran yang lain.
                                </div>
                            </div>
                        ) : (
                            daftarDosen.map((dosen) => (
                                <div key={dosen.id} className="dosen-card">
                                    <div className="dosen-photo-container">
                                        <div className="dosen-arch-backdrop" />
                                        <FotoKartuDosen nama={dosen.nama} fotoUrl={dosen.foto_url} />
                                    </div>

                                    <div className="dosen-info">
                                        <div className="dosen-name">{dosen.nama}</div>
                                        <div className="dosen-nidn-title">NIDN / NUPTK</div>
                                        <div className="dosen-nidn-number">{dosen.nidn_nuptk || '-'}</div>
                                    </div>

                                    <div className="dosen-tabs">
                                        <a
                                            href={dosen.link_scholar || '#'}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="dosen-tab-btn"
                                            style={!dosen.link_scholar ? { opacity: 0.45, pointerEvents: 'none' } : undefined}
                                        >
                                            Google Scholar
                                        </a>
                                        <a
                                            href={dosen.link_sinta || '#'}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="dosen-tab-btn"
                                            style={!dosen.link_sinta ? { opacity: 0.45, pointerEvents: 'none' } : undefined}
                                        >
                                            Sinta
                                        </a>
                                        <a
                                            href={dosen.link_pddikti || '#'}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="dosen-tab-btn"
                                            style={!dosen.link_pddikti ? { opacity: 0.45, pointerEvents: 'none' } : undefined}
                                        >
                                            PDDikti
                                        </a>
                                        {dosen.link_scopus && (
                                            <a
                                                href={dosen.link_scopus}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="dosen-tab-btn"
                                            >
                                                Scopus
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Pagination */}
                    {!memuat && meta.total > 0 && (
                        <div className="pagination-container">
                            <ul className="pagination-nav">
                                <li className={`page-item ${meta.current_page <= 1 ? 'disabled' : ''}`}>
                                    <button
                                        type="button"
                                        onClick={() => setHalaman((p) => Math.max(1, p - 1))}
                                        disabled={meta.current_page <= 1}
                                        className="page-link nav-btn"
                                    >
                                        &laquo; Prev
                                    </button>
                                </li>

                                {daftarHalaman().map((item, idx) =>
                                    item === '...' ? (
                                        <li key={`el-${idx}`} className="page-item">
                                            <span className="page-ellipsis">...</span>
                                        </li>
                                    ) : (
                                        <li key={item} className={`page-item ${item === meta.current_page ? 'active' : ''}`}>
                                            <button
                                                type="button"
                                                onClick={() => setHalaman(item)}
                                                className="page-link"
                                            >
                                                {item}
                                            </button>
                                        </li>
                                    )
                                )}

                                <li className={`page-item ${meta.current_page >= meta.last_page ? 'disabled' : ''}`}>
                                    <button
                                        type="button"
                                        onClick={() => setHalaman((p) => Math.min(meta.last_page, p + 1))}
                                        disabled={meta.current_page >= meta.last_page}
                                        className="page-link nav-btn"
                                    >
                                        Next &raquo;
                                    </button>
                                </li>
                            </ul>

                            <div className="pagination-info">
                                Menampilkan <strong>{meta.from} - {meta.to}</strong> dari <strong>{meta.total}</strong> Dosen
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </NavbarPublic>
    );
}