<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class OrderItem extends Model
{
    protected $fillable = ['seller_order_id', 'product_id', 'product_name', 'unit', 'quantity', 'price', 'subtotal', 'pickup_date', 'pickup_start_time', 'pickup_end_time', 'status'];
    protected function casts(): array { return ['quantity' => 'decimal:3', 'price' => 'decimal:2', 'subtotal' => 'decimal:2', 'pickup_date' => 'date']; }
    public function sellerOrder(): BelongsTo { return $this->belongsTo(SellerOrder::class); }
    public function product(): BelongsTo { return $this->belongsTo(Product::class); }
    public function statusHistories(): HasMany { return $this->hasMany(OrderStatusHistory::class); }
}
