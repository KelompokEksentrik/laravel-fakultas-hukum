<?php

use App\Http\Controllers\Api\AutentikasiController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\DosenController;
use App\Http\Controllers\Api\KurikulumController;
use App\Http\Controllers\Api\PengaturanNavigasiController;
use App\Http\Controllers\Api\PengaturanRektoratController;

Route::prefix('v1')->group(function () {
    Route::post('/masuk', [AutentikasiController::class, 'masuk']);

    Route::get('/publik/dosen', [DosenController::class, 'publik']);
    Route::get('/publik/kurikulum-peta', [KurikulumController::class, 'publik']);
    Route::get('/publik/navigasi', [PengaturanNavigasiController::class, 'publik']);
    Route::get('/publik/rektorat', [PengaturanRektoratController::class, 'publik']);
    Route::get('/publik/kurikulum-penilaian', [KurikulumPenilaianController::class, 'publik']);

    // Admin
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/profil', [AutentikasiController::class, 'profil']);
        Route::post('/keluar', [AutentikasiController::class, 'keluar']);
        Route::post('/dosen-sinkron-sort', [DosenController::class, 'sinkronSort']);

        // Manajemen Dosen
        Route::get('/dosen', [DosenController::class, 'index']);
        Route::post('/dosen', [DosenController::class, 'store']);
        Route::post('/dosen/{id}', [DosenController::class, 'update']); // pakai POST agar support multipart upload foto
        Route::delete('/dosen/{id}', [DosenController::class, 'destroy']);
        Route::post('/dosen-import', [DosenController::class, 'importCsv']);

        // Kurikulum
        Route::get('/kurikulum-peta', [KurikulumController::class, 'index']);
        Route::post('/kurikulum-peta', [KurikulumController::class, 'storeProfil']);
        Route::post('/kurikulum-peta/{id}', [KurikulumController::class, 'updateProfil']);
        Route::delete('/kurikulum-peta/{id}', [KurikulumController::class, 'destroyProfil']);
        Route::post('/kurikulum-peta/{id}/cpl', [KurikulumController::class, 'storeCpl']);
        Route::post('/kurikulum-peta/{id}/cpl/{cplId}', [KurikulumController::class, 'updateCpl']);
        Route::delete('/kurikulum-peta/{id}/cpl/{cplId}', [KurikulumController::class, 'destroyCpl']);
        Route::post('/kurikulum-peta/{id}/mata-kuliah', [KurikulumController::class, 'storeMataKuliah']);
        Route::post('/kurikulum-peta/{id}/mata-kuliah/{mkId}', [KurikulumController::class, 'updateMataKuliah']);
        Route::delete('/kurikulum-peta/{id}/mata-kuliah/{mkId}', [KurikulumController::class, 'destroyMataKuliah']);
        Route::post('/kurikulum-peta/seed-default', [KurikulumController::class, 'seedDefault']);
        Route::get('/kurikulum-penilaian', [KurikulumController::class, 'showPenilaian']);
        Route::put('/kurikulum-penilaian', [KurikulumController::class, 'updatePenilaian']);

        // Rektorat (di dalam auth:sanctum & sesuai path API_V1_BASE)
        Route::prefix('admin')->group(function () {
            Route::get('/rektorat', [PengaturanRektoratController::class, 'showAdmin']);
            Route::put('/rektorat', [PengaturanRektoratController::class, 'updateAdmin']);
            Route::post('/upload', [PengaturanRektoratController::class, 'upload']);
        });

        // Navigasi
        Route::get('/navigasi-publik', [PengaturanNavigasiController::class, 'show']);
        Route::put('/navigasi-publik', [PengaturanNavigasiController::class, 'update']);
    });
});