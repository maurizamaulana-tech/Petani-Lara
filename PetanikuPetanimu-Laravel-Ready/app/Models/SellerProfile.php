<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SellerProfile extends Model
{
    protected $fillable = ['user_id', 'store_name', 'phone', 'location', 'address', 'description', 'latitude', 'longitude', 'verification_status'];
    protected function casts(): array { return ['latitude' => 'decimal:7', 'longitude' => 'decimal:7']; }
    public function user(): BelongsTo { return $this->belongsTo(User::class); }
}
