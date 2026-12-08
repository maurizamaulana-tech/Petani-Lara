<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CartItem extends Model
{
    protected $fillable = ['cart_id', 'product_id', 'quantity', 'pickup_date', 'pickup_start_time', 'pickup_end_time'];
    protected function casts(): array { return ['quantity' => 'decimal:3', 'pickup_date' => 'date']; }
    public function cart(): BelongsTo { return $this->belongsTo(Cart::class); }
    public function product(): BelongsTo { return $this->belongsTo(Product::class); }
}
