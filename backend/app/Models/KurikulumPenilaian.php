<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class KurikulumPenilaian extends Model
{
    protected $table = 'kurikulum_penilaians';

    protected $fillable = [
        'judul_banner',
        'kolom_komponen',
        'kolom_cbl',
        'kolom_pjbl',
        'kolom_cpjbl',
        'baris',
        'label_total',
        'total_cbl',
        'total_pjbl',
        'total_cpjbl',
        'catatan_bawah',
    ];

    protected $casts = [
        'baris' => 'array',
    ];
}