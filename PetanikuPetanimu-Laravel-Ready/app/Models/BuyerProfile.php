<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class BuyerProfile extends Model
{
    protected $fillable = ['user_id', 'phone', 'location', 'address', 'description'];
    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function interests(): HasMany { return $this->hasMany(BuyerInterest::class, 'buyer_profile_id'); }
}
