<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PengaturanRektorat extends Model
{
    protected $table = 'pengaturan_rektorat';

    protected $fillable = [
        'judul_kecil',
        'judul_utama',
        'tagline',
        'logo_kiri_url',
        'logo_kanan_url',
        'background_url',
        'items',
    ];

    protected $casts = [
        'items' => 'array',
    ];
}