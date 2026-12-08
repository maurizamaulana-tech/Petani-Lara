<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    protected $fillable = ['buyer_id', 'order_number', 'grand_total', 'payment_method', 'status'];
    protected function casts(): array { return ['grand_total' => 'decimal:2']; }
    public function buyer(): BelongsTo { return $this->belongsTo(User::class, 'buyer_id'); }
    public function sellerOrders(): HasMany { return $this->hasMany(SellerOrder::class); }
}
