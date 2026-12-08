<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BuyerInterest extends Model
{
    public $timestamps = false;
    protected $fillable = ['buyer_profile_id', 'category_id', 'created_at'];
    public function buyerProfile(): BelongsTo { return $this->belongsTo(BuyerProfile::class); }
    public function category(): BelongsTo { return $this->belongsTo(Category::class); }
}
