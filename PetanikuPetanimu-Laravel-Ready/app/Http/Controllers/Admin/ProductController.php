<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class ProductController extends Controller
{
    public function index(Request $request): View
    {
        $products = Product::with('seller', 'category')->when($request->filled('status'), fn ($query) => $query->where('status', $request->string('status')->toString()))->latest()->paginate(20);
        return view('admin.products', compact('products'));
    }

    public function updateStatus(Request $request, Product $product): RedirectResponse
    {
        $data = $request->validate(['status' => ['required', 'in:active,inactive,draft,sold_out']]);
        if ($data['status'] === 'active' && $product->seller?->sellerProfile?->verification_status !== 'verified') {
            return back()->withErrors(['status' => 'Petani harus diverifikasi sebelum produknya diaktifkan.']);
        }
        $product->update(['status' => $data['status']]);
        return back()->with('success', 'Status produk diperbarui.');
    }
}
