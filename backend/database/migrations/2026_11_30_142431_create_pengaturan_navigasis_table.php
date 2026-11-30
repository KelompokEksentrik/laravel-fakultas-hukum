<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('pengaturan_navigasis', function (Blueprint $table) {
            $table->id();
            $table->boolean('navbar_aktif')->default(true);
            $table->boolean('footer_aktif')->default(true);
            $table->string('brand_judul')->default('Fakultas Hukum UNPAM');
            $table->string('brand_subjudul')->default('Universitas Pamulang');
            $table->json('menu_items')->nullable();
            $table->string('footer_deskripsi')->nullable();
            $table->string('footer_hak_cipta')->default('© Fakultas Hukum Universitas Pamulang');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pengaturan_navigasis');
    }
};