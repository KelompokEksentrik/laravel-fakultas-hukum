<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PengaturanNavigasi extends Model
{
    protected $fillable = [
        'navbar_aktif',
        'footer_aktif',
        'brand_judul',
        'brand_subjudul',
        'menu_items',
        'footer_deskripsi',
        'footer_hak_cipta',
    ];

    protected $casts = [
        'navbar_aktif' => 'boolean',
        'footer_aktif' => 'boolean',
        'menu_items' => 'array',
    ];
}