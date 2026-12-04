<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PengaturanRektorat;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class PengaturanRektoratController extends Controller
{
    private function defaultPayload(): array
    {
        return [
            'judul_kecil' => 'PIMPINAN YAYASAN & REKTORAT',
            'judul_utama' => 'UNIVERSITAS PAMULANG',
            'tagline' => 'Berbagi Untuk Negeri',
            'logo_kiri_url' => 'https://satu.unpam.ac.id/assets/ysj-logo-AIAnzpNM.png',
            'logo_kanan_url' => 'https://satu.unpam.ac.id/assets/unpam-logo-BVyurWhA.png',
            'background_url' => 'https://cms.unpam.ac.id/storage/assets/pages/content/O02reEx6ECrROhwjGBQsfx8mK6kZuBXfHJWe7p0h.png',
            'items' => [
                [
                    'id' => 'pimpinan-1',
                    'nama' => 'Dr. (H.C) Drs. H. Darsono',
                    'jabatan' => 'Pendiri Yayasan Sasmita Jaya & Universitas Pamulang',
                    'kelompok' => 'top',
                    'foto_url' => 'https://cms.unpam.ac.id/storage/assets/pages/content/uGvuB1mi9zF3HxSbNIZkDDQoRUEPVj2xRuxvenHK.png',
                    'biografi' => 'Pendiri Yayasan Sasmita Jaya dan Universitas Pamulang yang mendedikasikan hidupnya untuk memperluas akses pendidikan tinggi terjangkau dan berkualitas bagi masyarakat luas.',
                    'urutan' => 1,
                    'aktif' => true,
                ],
                [
                    'id' => 'pimpinan-2',
                    'nama' => 'Dr. Pranoto, S.E., M.M.',
                    'jabatan' => 'Ketua Yayasan Sasmita Jaya',
                    'kelompok' => 'top',
                    'foto_url' => 'https://cms.unpam.ac.id/storage/assets/pages/content/XHhwlpqrPPOUksrdO4KlO3QKqNDchCwibQqlS0nA.png',
                    'biografi' => 'Ketua Yayasan Sasmita Jaya yang memimpin pengembangan tata kelola kelembagaan, kemandirian pendidikan, serta penguatan ekosistem akademik di lingkungan Yayasan Sasmita Jaya dan Universitas Pamulang.',
                    'urutan' => 2,
                    'aktif' => true,
                ],
                [
                    'id' => 'pimpinan-3',
                    'nama' => 'Dr. E. Nurzaman, AM, M.M., M.Si.',
                    'jabatan' => 'Rektor Universitas Pamulang',
                    'kelompok' => 'top',
                    'foto_url' => 'https://cms.unpam.ac.id/storage/assets/pages/content/241NeGbhYvDmK4QgfgKPJPfPSsBiHOXugAFbM2dT.png',
                    'biografi' => 'Dr. E. Nurzaman AM adalah seorang akademisi dengan pengalaman dalam bidang manajemen pendidikan, pengembangan sumber daya manusia, serta peningkatan kompetensi guru dan tenaga kependidikan.',
                    'urutan' => 3,
                    'aktif' => true,
                ],
                [
                    'id' => 'pimpinan-4',
                    'nama' => 'Assoc. Prof. Dr. Ubaid Al Faruq, S.Pd., M.Pd.',
                    'jabatan' => 'Wakil Rektor I',
                    'kelompok' => 'bottom',
                    'foto_url' => 'https://cms.unpam.ac.id/storage/assets/pages/content/R4jZ1M9l1JAmLZt1HyjdHGfKuGebHrFCYGSCyxh4.png',
                    'biografi' => 'Wakil Rektor I Bidang Akademik yang mengoordinasikan pengembangan kurikulum, mutu pembelajaran, layanan akademik mahasiswa, serta penjaminan kualitas proses belajar mengajar.',
                    'urutan' => 4,
                    'aktif' => true,
                ],
                [
                    'id' => 'pimpinan-5',
                    'nama' => 'Assoc. Prof. Dr. M. Wildan, S.S., M.A.',
                    'jabatan' => 'Wakil Rektor II',
                    'kelompok' => 'bottom',
                    'foto_url' => 'https://cms.unpam.ac.id/storage/assets/pages/content/J7uMJKGRkOArFMXRNZ9sZwo8qYr2mYyKAeApGTlI.png',
                    'biografi' => 'Wakil Rektor II Bidang Sumber Daya, Keuangan, dan Umum yang mengelola perencanaan anggaran, pengembangan SDM, sarana prasarana, serta dukungan operasional kampus.',
                    'urutan' => 5,
                    'aktif' => true,
                ],
                [
                    'id' => 'pimpinan-6',
                    'nama' => 'Assoc. Prof. Dr. Dameis Surya Anggara, S.Pd., M.Pd.',
                    'jabatan' => 'Wakil Rektor III',
                    'kelompok' => 'bottom',
                    'foto_url' => 'https://cms.unpam.ac.id/storage/assets/pages/content/Kl9FtmQ5eujdMNoM0vN0PqNeiclilfIiX2DIjA7j.png',
                    'biografi' => 'Wakil Rektor III Bidang Kemahasiswaan dan Alumni yang membina organisasi kemahasiswaan, pengembangan minat bakat, prestasi mahasiswa, serta jejaring alumni.',
                    'urutan' => 6,
                    'aktif' => true,
                ],
                [
                    'id' => 'pimpinan-7',
                    'nama' => 'Prof. Dr. Oksidelfa Yanto, S.H., M.H.',
                    'jabatan' => 'Wakil Rektor IV',
                    'kelompok' => 'bottom',
                    'foto_url' => 'https://cms.unpam.ac.id/storage/assets/pages/content/W5WHE6I2yHhQXzR0u8DlDcbP4he8LzwgKpbSIKrA.png',
                    'biografi' => 'Wakil Rektor IV Bidang Kerja Sama, Penelitian, dan Pengabdian kepada Masyarakat yang memperluas kemitraan strategis dalam maupun luar negeri serta penguatan riset dan pengabdian.',
                    'urutan' => 7,
                    'aktif' => true,
                ],
            ],
        ];
    }

    private function getOrCreateRecord(): PengaturanRektorat
    {
        $record = PengaturanRektorat::first();
        if (!$record) {
            $record = PengaturanRektorat::create($this->defaultPayload());
        }
        return $record;
    }

    public function publik()
    {
        $record = $this->getOrCreateRecord();
        $items = collect($record->items ?? [])
            ->filter(fn ($item) => ($item['aktif'] ?? true) !== false)
            ->sortBy(fn ($item) => (int) ($item['urutan'] ?? 0))
            ->values()
            ->all();

        return response()->json([
            'success' => true,
            'data' => [
                'judul_kecil' => $record->judul_kecil,
                'judul_utama' => $record->judul_utama,
                'tagline' => $record->tagline,
                'logo_kiri_url' => $record->logo_kiri_url,
                'logo_kanan_url' => $record->logo_kanan_url,
                'background_url' => $record->background_url,
                'items' => $items,
            ],
        ]);
    }

    public function showAdmin()
    {
        $record = $this->getOrCreateRecord();

        return response()->json([
            'success' => true,
            'data' => $record,
        ]);
    }

    public function updateAdmin(Request $request)
    {
        $validated = $request->validate([
            'judul_kecil' => 'nullable|string|max:255',
            'judul_utama' => 'nullable|string|max:255',
            'tagline' => 'nullable|string|max:255',
            'logo_kiri_url' => 'nullable|string',
            'logo_kanan_url' => 'nullable|string',
            'background_url' => 'nullable|string',
            'items' => 'required|array',
            'items.*.id' => 'required|string',
            'items.*.nama' => 'required|string|max:255',
            'items.*.jabatan' => 'required|string|max:255',
            'items.*.kelompok' => 'required|in:top,bottom',
            'items.*.foto_url' => 'nullable|string',
            'items.*.biografi' => 'nullable|string',
            'items.*.urutan' => 'nullable|integer',
            'items.*.aktif' => 'nullable|boolean',
        ]);

        $record = $this->getOrCreateRecord();
        $defaults = $this->defaultPayload();

        $record->update([
            'judul_kecil' => $validated['judul_kecil'] ?? $defaults['judul_kecil'],
            'judul_utama' => $validated['judul_utama'] ?? $defaults['judul_utama'],
            'tagline' => $validated['tagline'] ?? $defaults['tagline'],
            'logo_kiri_url' => $validated['logo_kiri_url'] ?? $defaults['logo_kiri_url'],
            'logo_kanan_url' => $validated['logo_kanan_url'] ?? $defaults['logo_kanan_url'],
            'background_url' => $validated['background_url'] ?? $defaults['background_url'],
            'items' => $validated['items'],
        ]);

        return response()->json([
            'success' => true,
            'data' => $record->fresh(),
        ]);
    }

    public function upload(Request $request)
    {
        $request->validate([
            'file' => 'required|image|mimes:jpg,jpeg,png,webp|max:4096',
            'folder' => 'nullable|string|max:100',
        ]);

        $file = $request->file('file');
        $folder = preg_replace('/[^a-zA-Z0-9_-]/', '', $request->input('folder', 'rektorat')) ?: 'rektorat';
        $ext = strtolower($file->getClientOriginalExtension() ?: 'png');
        $namaFile = $folder . '/' . Str::uuid() . '.' . $ext;

        if (!config('filesystems.disks.s3.bucket')) {
            return response()->json([
                'success' => false,
                'message' => 'Storage S3 belum dikonfigurasi di server.',
            ], 500);
        }

        try {
            config(['filesystems.disks.s3.throw' => true]);
            Storage::forgetDisk('s3');

            $uploaded = Storage::disk('s3')->put(
                $namaFile,
                file_get_contents($file->getRealPath()),
                [
                    'visibility' => 'public',
                    'ContentType' => $file->getMimeType() ?: 'image/png',
                ]
            );
        } catch (\Throwable $e) {
            $detail = $e->getPrevious()?->getMessage() ?: $e->getMessage();
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengunggah gambar ke storage: ' . $detail,
            ], 500);
        }

        if (!$uploaded) {
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengunggah gambar ke storage (periksa kredensial S3 / bucket Supabase).',
            ], 500);
        }

        $url = Storage::disk('s3')->url($namaFile);
        if (str_contains($url, '.storage.supabase.co/storage/v1/s3/')) {
            $url = str_replace('/storage/v1/s3/', '/storage/v1/object/public/', $url);
        }

        return response()->json([
            'success' => true,
            'url' => $url,
            'path' => $namaFile,
        ]);
    }
}