<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;

class CatalogController extends Controller
{
    public function index(Request $request): View
    {
        $products = Product::query()
            ->with(['category', 'seller.sellerProfile', 'images'])
            ->where('status', 'active')
            ->whereHas('seller', fn ($query) => $query->where('is_active', true)
                ->whereHas('sellerProfile', fn ($profile) => $profile->where('verification_status', 'verified')))
            ->when($request->filled('q'), fn ($query) => $query->where('name', 'like', '%'.$request->string('q')->toString().'%'))
            ->when($request->filled('category'), fn ($query) => $query->whereHas('category', fn ($category) => $category->where('slug', $request->string('category')->toString())))
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return view('products.index', [
            'products' => $products,
            'categories' => Category::where('is_active', true)->orderBy('name')->get(),
        ]);
    }

    public function show(Product $product): View
    {
        abort_unless($product->status === 'active', 404);
        abort_unless($product->seller?->is_active && $product->seller?->sellerProfile?->verification_status === 'verified', 404);

        $product->load(['category', 'seller.sellerProfile', 'images']);

        return view('products.show', compact('product'));
    }
}
