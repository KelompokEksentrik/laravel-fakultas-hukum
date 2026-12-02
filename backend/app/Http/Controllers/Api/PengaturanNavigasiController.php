<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PengaturanNavigasi;
use Illuminate\Http\Request;

class PengaturanNavigasiController extends Controller
{
    private function getOrCreateDefault(): PengaturanNavigasi
    {
        return PengaturanNavigasi::firstOrCreate([], [
            'navbar_aktif' => true,
            'footer_aktif' => true,
            'brand_judul' => 'Fakultas Hukum UNPAM',
            'brand_subjudul' => 'Universitas Pamulang',
            'menu_items' => [
                ['id' => 'beranda', 'label' => 'Beranda', 'url' => '/', 'aktif' => true, 'buka_tab_baru' => false],
                ['id' => 'dosen', 'label' => 'Dosen', 'url' => '/dosen', 'aktif' => true, 'buka_tab_baru' => false],
                ['id' => 'peta-kurikulum', 'label' => 'Peta Kurikulum', 'url' => '/peta-kurikulum', 'aktif' => true, 'buka_tab_baru' => false],
            ],
            'footer_deskripsi' => 'Program Studi S-1 Ilmu Hukum — Pengembangan kurikulum berbasis Outcome-Based Education (OBE).',
            'footer_hak_cipta' => '© ' . date('Y') . ' Fakultas Hukum Universitas Pamulang',
        ]);
    }

    public function publik()
    {
        $cfg = $this->getOrCreateDefault();
        $menus = collect($cfg->menu_items ?? [])
            ->filter(fn ($item) => !empty($item['aktif']))
            ->map(function ($item) {
                $children = collect($item['children'] ?? [])
                    ->filter(fn ($sub) => !empty($sub['aktif']))
                    ->map(function ($sub) {
                        $sub['children'] = collect($sub['children'] ?? [])
                            ->filter(fn ($subsub) => !empty($subsub['aktif']))
                            ->values()
                            ->all();
                        return $sub;
                    })
                    ->values()
                    ->all();
                $item['children'] = $children;
                return $item;
            })
            ->values()
            ->all();

        return response()->json([
            'data' => [
                'navbar_aktif' => (bool) $cfg->navbar_aktif,
                'footer_aktif' => (bool) $cfg->footer_aktif,
                'brand_judul' => $cfg->brand_judul,
                'brand_subjudul' => $cfg->brand_subjudul,
                'menu_items' => $menus,
                'footer_deskripsi' => $cfg->footer_deskripsi,
                'footer_hak_cipta' => $cfg->footer_hak_cipta,
            ],
        ]);
    }

    public function show()
    {
        return response()->json([
            'data' => $this->getOrCreateDefault(),
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'navbar_aktif' => ['required', 'boolean'],
            'footer_aktif' => ['required', 'boolean'],
            'brand_judul' => ['required', 'string', 'max:150'],
            'brand_subjudul' => ['nullable', 'string', 'max:150'],
            'menu_items' => ['present', 'array'],
            'menu_items.*.id' => ['required', 'string', 'max:100'],
            'menu_items.*.label' => ['required', 'string', 'max:100'],
            'menu_items.*.memiliki_submenu' => ['boolean'],
            'menu_items.*.tipe_link' => ['nullable', 'string', 'in:internal,external'],
            'menu_items.*.url' => ['nullable', 'string', 'max:255'],
            'menu_items.*.aktif' => ['required', 'boolean'],
            'menu_items.*.buka_tab_baru' => ['boolean'],
            'menu_items.*.dibuat_oleh' => ['nullable', 'string', 'max:100'],
            'menu_items.*.dibuat_pada' => ['nullable', 'string', 'max:100'],
            'menu_items.*.children' => ['nullable', 'array'],
            'menu_items.*.children.*.id' => ['required', 'string', 'max:100'],
            'menu_items.*.children.*.label' => ['required', 'string', 'max:100'],
            'menu_items.*.children.*.memiliki_submenu' => ['boolean'],
            'menu_items.*.children.*.tipe_link' => ['nullable', 'string', 'in:internal,external'],
            'menu_items.*.children.*.url' => ['nullable', 'string', 'max:255'],
            'menu_items.*.children.*.aktif' => ['required', 'boolean'],
            'menu_items.*.children.*.buka_tab_baru' => ['boolean'],
            'menu_items.*.children.*.dibuat_oleh' => ['nullable', 'string', 'max:100'],
            'menu_items.*.children.*.dibuat_pada' => ['nullable', 'string', 'max:100'],
            'menu_items.*.children.*.children' => ['nullable', 'array'],
            'menu_items.*.children.*.children.*.id' => ['required', 'string', 'max:100'],
            'menu_items.*.children.*.children.*.label' => ['required', 'string', 'max:100'],
            'menu_items.*.children.*.children.*.tipe_link' => ['nullable', 'string', 'in:internal,external'],
            'menu_items.*.children.*.children.*.url' => ['required', 'string', 'max:255'],
            'menu_items.*.children.*.children.*.aktif' => ['required', 'boolean'],
            'menu_items.*.children.*.children.*.buka_tab_baru' => ['boolean'],
            'menu_items.*.children.*.children.*.dibuat_oleh' => ['nullable', 'string', 'max:100'],
            'menu_items.*.children.*.children.*.dibuat_pada' => ['nullable', 'string', 'max:100'],
            'footer_deskripsi' => ['nullable', 'string', 'max:500'],
            'footer_hak_cipta' => ['required', 'string', 'max:200'],
        ]);

        $cfg = $this->getOrCreateDefault();
        $cfg->update($validated);

        return response()->json([
            'message' => 'Pengaturan navigasi publik diperbarui.',
            'data' => $cfg->fresh(),
        ]);
    }
}