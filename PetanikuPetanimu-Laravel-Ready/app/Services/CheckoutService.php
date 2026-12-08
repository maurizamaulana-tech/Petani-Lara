<?php

namespace App\Services;

use App\Models\Cart;
use App\Models\Order;
use App\Models\Payment;
use App\Models\Product;
use App\Models\SellerOrder;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class CheckoutService
{
    public function checkout(User $buyer): Order
    {
        return DB::transaction(function () use ($buyer): Order {
            $cart = Cart::where('buyer_id', $buyer->id)
                ->with('items')
                ->lockForUpdate()
                ->firstOrFail();

            if ($cart->items->isEmpty()) {
                throw ValidationException::withMessages(['cart' => 'Keranjang masih kosong.']);
            }

            $productIds = $cart->items->pluck('product_id')->unique()->values();
            $products = Product::whereIn('id', $productIds)->lockForUpdate()->get()->keyBy('id');
            $grouped = [];
            $grandTotal = 0;

            foreach ($cart->items as $cartItem) {
                $product = $products->get($cartItem->product_id);
                if (!$product || $product->status !== 'active' || !$product->seller?->is_active
                    || $product->seller?->sellerProfile?->verification_status !== 'verified') {
                    throw ValidationException::withMessages(['cart' => 'Ada produk yang tidak lagi tersedia atau toko belum terverifikasi. Periksa keranjang.']);
                }
                if ((float) $cartItem->quantity <= 0 || (float) $cartItem->quantity > (float) $product->stock) {
                    throw ValidationException::withMessages(['cart' => 'Stok '.$product->name.' tidak mencukupi.']);
                }
                if (!$cartItem->pickup_date || !$cartItem->pickup_start_time || !$cartItem->pickup_end_time) {
                    throw ValidationException::withMessages(['cart' => 'Setiap produk harus memiliki jadwal pengambilan.']);
                }

                $pickupDate = Carbon::parse($cartItem->pickup_date);
                $scheduleExists = $product->seller->pickupSchedules()
                    ->where('is_active', true)
                    ->where('day_of_week', $pickupDate->dayOfWeek)
                    ->where('start_time', '<=', $cartItem->pickup_start_time)
                    ->where('end_time', '>=', $cartItem->pickup_end_time)
                    ->exists();
                if (!$scheduleExists) {
                    throw ValidationException::withMessages(['cart' => 'Jadwal pengambilan '.$product->name.' sudah tidak tersedia.']);
                }

                $key = implode('|', [
                    $product->seller_id,
                    $pickupDate->toDateString(),
                    substr((string) $cartItem->pickup_start_time, 0, 5),
                    substr((string) $cartItem->pickup_end_time, 0, 5),
                ]);
                $subtotal = round((float) $product->price * (float) $cartItem->quantity, 2);
                $grouped[$key]['seller_id'] = $product->seller_id;
                $grouped[$key]['pickup_date'] = $pickupDate->toDateString();
                $grouped[$key]['pickup_start_time'] = $cartItem->pickup_start_time;
                $grouped[$key]['pickup_end_time'] = $cartItem->pickup_end_time;
                $grouped[$key]['items'][] = [
                    'product' => $product,
                    'quantity' => $cartItem->quantity,
                    'price' => $product->price,
                    'subtotal' => $subtotal,
                ];
                $grandTotal += $subtotal;
            }

            $order = Order::create([
                'buyer_id' => $buyer->id,
                'order_number' => 'LTD-'.now()->format('Ymd').'-'.Str::upper(Str::random(7)),
                'grand_total' => $grandTotal,
                'payment_method' => 'cash_on_pickup',
                'status' => 'pending',
            ]);

            foreach ($grouped as $group) {
                $subtotal = array_sum(array_column($group['items'], 'subtotal'));
                $sellerOrder = SellerOrder::create([
                    'order_id' => $order->id,
                    'seller_id' => $group['seller_id'],
                    'seller_order_number' => $order->order_number.'-S'.Str::upper(Str::random(4)),
                    'pickup_date' => $group['pickup_date'],
                    'pickup_start_time' => $group['pickup_start_time'],
                    'pickup_end_time' => $group['pickup_end_time'],
                    'subtotal' => $subtotal,
                    'status' => 'pending',
                ]);

                foreach ($group['items'] as $entry) {
                    $product = $entry['product'];
                    $sellerOrder->items()->create([
                        'product_id' => $product->id,
                        'product_name' => $product->name,
                        'unit' => $product->unit,
                        'quantity' => $entry['quantity'],
                        'price' => $entry['price'],
                        'subtotal' => $entry['subtotal'],
                        'pickup_date' => $group['pickup_date'],
                        'pickup_start_time' => $group['pickup_start_time'],
                        'pickup_end_time' => $group['pickup_end_time'],
                        'status' => 'pending',
                    ]);
                    $product->decrement('stock', $entry['quantity']);
                }

                Payment::create([
                    'seller_order_id' => $sellerOrder->id,
                    'method' => 'cash_on_pickup',
                    'amount' => $subtotal,
                    'status' => 'unpaid',
                ]);
            }

            $cart->items()->delete();
            return $order->load('sellerOrders.items');
        }, 3);
    }
}
