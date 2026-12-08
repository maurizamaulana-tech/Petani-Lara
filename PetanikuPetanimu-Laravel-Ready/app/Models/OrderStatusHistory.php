<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrderStatusHistory extends Model
{
    public $timestamps = false;
    protected $fillable = ['order_item_id', 'changed_by', 'old_status', 'new_status', 'note', 'created_at'];
    protected function casts(): array { return ['created_at' => 'datetime']; }
    public function item(): BelongsTo { return $this->belongsTo(OrderItem::class, 'order_item_id'); }
    public function user(): BelongsTo { return $this->belongsTo(User::class, 'changed_by'); }
}
