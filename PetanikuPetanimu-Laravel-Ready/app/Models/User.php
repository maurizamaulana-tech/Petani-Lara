<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    public const ROLE_BUYER = 'buyer';
    public const ROLE_SELLER = 'seller';
    public const ROLE_ADMIN = 'admin';

    protected $fillable = [
        'name', 'username', 'email', 'password', 'role', 'is_active', 'profile_photo_path',
    ];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_active' => 'boolean',
        ];
    }

    public function buyerProfile(): HasOne { return $this->hasOne(BuyerProfile::class); }
    public function sellerProfile(): HasOne { return $this->hasOne(SellerProfile::class); }
    public function products(): HasMany { return $this->hasMany(Product::class, 'seller_id'); }
    public function cart(): HasOne { return $this->hasOne(Cart::class, 'buyer_id'); }
    public function orders(): HasMany { return $this->hasMany(Order::class, 'buyer_id'); }
    public function sellerOrders(): HasMany { return $this->hasMany(SellerOrder::class, 'seller_id'); }
    public function pickupSchedules(): HasMany { return $this->hasMany(SellerPickupSchedule::class, 'seller_id'); }
    public function reviewsWritten(): HasMany { return $this->hasMany(Review::class, 'buyer_id'); }
    public function reviewsReceived(): HasMany { return $this->hasMany(Review::class, 'seller_id'); }

    public function isRole(string $role): bool { return $this->role === $role; }
}
