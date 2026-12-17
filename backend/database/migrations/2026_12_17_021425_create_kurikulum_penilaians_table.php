<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kurikulum_penilaians', function (Blueprint $table) {
            $table->id();
            $table->string('judul_banner')->default('KOMPONEN PENILAIAN CBL, PjBL, DAN CPjBL');
            $table->string('kolom_komponen')->default('Komponen Penilaian');
            $table->string('kolom_cbl')->default('CBL');
            $table->string('kolom_pjbl')->default('PjBL');
            $table->string('kolom_cpjbl')->default('CPjBL');
            $table->json('baris');
            $table->string('label_total')->default('TOTAL');
            $table->string('total_cbl')->default('100%');
            $table->string('total_pjbl')->default('100%');
            $table->string('total_cpjbl')->default('100%');
            $table->text('catatan_bawah')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kurikulum_penilaians');
    }
};