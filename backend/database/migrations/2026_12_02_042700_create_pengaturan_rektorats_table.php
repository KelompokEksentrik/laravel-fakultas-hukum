<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pengaturan_rektorat', function (Blueprint $table) {
            $table->id();
            $table->string('judul_kecil')->default('PIMPINAN YAYASAN & REKTORAT');
            $table->string('judul_utama')->default('UNIVERSITAS PAMULANG');
            $table->string('tagline')->default('Berbagi Untuk Negeri');
            $table->text('logo_kiri_url')->nullable();
            $table->text('logo_kanan_url')->nullable();
            $table->text('background_url')->nullable();
            $table->json('items');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pengaturan_rektorat');
    }
};