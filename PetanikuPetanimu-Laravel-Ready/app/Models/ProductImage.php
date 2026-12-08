<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductImage extends Model
{
    public $timestamps = false;
    protected $fillable = ['product_id', 'image_path', 'is_cover', 'sort_order', 'created_at'];
    protected function casts(): array { return ['is_cover' => 'boolean', 'sort_order' => 'integer', 'created_at' => 'datetime']; }
    public function product(): BelongsTo { return $this->belongsTo(Product::class); }
}
