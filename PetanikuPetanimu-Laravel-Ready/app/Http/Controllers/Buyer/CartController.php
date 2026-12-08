<?php

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class CartController extends Controller
{
    public function index(Request $request): View
    {
        $cart = Cart::firstOrCreate(['buyer_id' => $request->user()->id]);
        $cart->load('items.product.images', 'items.product.seller.sellerProfile');
        return view('buyer.cart', compact('cart'));
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'product_id' => ['required', 'integer', 'exists:products,id'],
            'quantity' => ['required', 'numeric', 'gt:0'],
            'pickup_date' => ['required', 'date', 'after_or_equal:today'],
            'pickup_start_time' => ['required', 'date_format:H:i'],
            'pickup_end_time' => ['required', 'date_format:H:i', 'after:pickup_start_time'],
        ]);

        $product = Product::where('status', 'active')->findOrFail($data['product_id']);
        abort_unless($product->seller?->sellerProfile?->verification_status === 'verified', 404);

        if ((float) $data['quantity'] > (float) $product->stock) {
            return back()->withErrors(['quantity' => 'Jumlah melebihi stok yang tersedia.']);
        }

        $cart = Cart::firstOrCreate(['buyer_id' => $request->user()->id]);
        $cart->items()->updateOrCreate(
            ['product_id' => $product->id],
            [
                'quantity' => $data['quantity'],
                'pickup_date' => $data['pickup_date'],
                'pickup_start_time' => $data['pickup_start_time'],
                'pickup_end_time' => $data['pickup_end_time'],
            ],
        );

        return redirect()->route('buyer.cart')->with('success', 'Produk ditambahkan ke keranjang.');
    }

    public function update(Request $request, CartItem $item): RedirectResponse
    {
        abort_unless($item->cart?->buyer_id === $request->user()->id, 404);
        $data = $request->validate([
            'quantity' => ['required', 'numeric', 'gt:0'],
            'pickup_date' => ['required', 'date', 'after_or_equal:today'],
            'pickup_start_time' => ['required', 'date_format:H:i'],
            'pickup_end_time' => ['required', 'date_format:H:i', 'after:pickup_start_time'],
        ]);
        if ((float) $data['quantity'] > (float) $item->product->stock) {
            return back()->withErrors(['quantity' => 'Jumlah melebihi stok yang tersedia.']);
        }
        $item->update($data);
        return back()->with('success', 'Keranjang diperbarui.');
    }

    public function destroy(Request $request, CartItem $item): RedirectResponse
    {
        abort_unless($item->cart?->buyer_id === $request->user()->id, 404);
        $item->delete();
        return back()->with('success', 'Produk dihapus dari keranjang.');
    }
}
