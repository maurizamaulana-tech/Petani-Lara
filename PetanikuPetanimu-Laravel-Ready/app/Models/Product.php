<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    protected $fillable = ['seller_id', 'category_id', 'name', 'description', 'price', 'unit', 'stock', 'harvest_date', 'status'];
    protected function casts(): array { return ['price' => 'decimal:2', 'stock' => 'decimal:3', 'harvest_date' => 'date']; }
    public function seller(): BelongsTo { return $this->belongsTo(User::class, 'seller_id'); }
    public function category(): BelongsTo { return $this->belongsTo(Category::class); }
    public function images(): HasMany { return $this->hasMany(ProductImage::class)->orderByDesc('is_cover')->orderBy('sort_order'); }
    public function coverImage() { return $this->hasOne(ProductImage::class)->where('is_cover', true); }
    public function orderItems(): HasMany { return $this->hasMany(OrderItem::class); }
}
