<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

class ProductController extends Controller
{
    public function index(Request $request): View
    {
        $products = $request->user()->products()->with('category', 'images')->latest()->paginate(12);
        return view('seller.products.index', compact('products'));
    }

    public function create(): View
    {
        return view('seller.products.form', ['product' => null, 'categories' => Category::where('is_active', true)->orderBy('name')->get()]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validateProduct($request);
        $seller = $request->user();
        $isVerified = $seller->sellerProfile?->verification_status === 'verified';

        $product = DB::transaction(function () use ($request, $data, $seller, $isVerified) {
            $product = $seller->products()->create([
                'category_id' => $data['category_id'],
                'name' => $data['name'],
                'description' => $data['description'] ?? null,
                'price' => $data['price'],
                'unit' => $data['unit'],
                'stock' => $data['stock'],
                'harvest_date' => $data['harvest_date'] ?? null,
                'status' => $isVerified ? 'active' : 'draft',
            ]);
            $this->saveImages($request, $product, true);
            return $product;
        });

        $message = $isVerified ? 'Komoditas berhasil diterbitkan.' : 'Komoditas tersimpan sebagai draft sampai toko diverifikasi admin.';
        return redirect()->route('seller.products.index')->with('success', $message);
    }

    public function edit(Request $request, Product $product): View
    {
        $this->authorizeOwner($request, $product);
        $product->load('images');
        return view('seller.products.form', ['product' => $product, 'categories' => Category::where('is_active', true)->orderBy('name')->get()]);
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $this->authorizeOwner($request, $product);
        $data = $this->validateProduct($request, false);
        DB::transaction(function () use ($request, $data, $product) {
            $product->update([
                'category_id' => $data['category_id'],
                'name' => $data['name'],
                'description' => $data['description'] ?? null,
                'price' => $data['price'],
                'unit' => $data['unit'],
                'stock' => $data['stock'],
                'harvest_date' => $data['harvest_date'] ?? null,
            ]);
            $this->saveImages($request, $product, false);
        });
        return redirect()->route('seller.products.index')->with('success', 'Komoditas berhasil diperbarui.');
    }

    public function destroy(Request $request, Product $product): RedirectResponse
    {
        $this->authorizeOwner($request, $product);
        if ($product->orderItems()->exists()) {
            $product->update(['status' => 'inactive']);
            return back()->with('success', 'Produk pernah dipesan, sehingga dinonaktifkan agar riwayat transaksi tetap utuh.');
        }
        foreach ($product->images as $image) Storage::disk('public')->delete($image->image_path);
        $product->delete();
        return back()->with('success', 'Produk berhasil dihapus.');
    }

    private function validateProduct(Request $request, bool $coverRequired = true): array
    {
        return $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'name' => ['required', 'string', 'max:160'],
            'description' => ['nullable', 'string', 'max:3000'],
            'price' => ['required', 'numeric', 'min:1'],
            'unit' => ['required', 'string', 'max:30'],
            'stock' => ['required', 'numeric', 'min:0'],
            'harvest_date' => ['nullable', 'date'],
            'cover' => [$coverRequired ? 'required' : 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:6144'],
            'gallery' => ['nullable', 'array', 'max:4'],
            'gallery.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:6144'],
        ]);
    }

    private function saveImages(Request $request, Product $product, bool $isNew): void
    {
        if ($request->hasFile('cover')) {
            $oldCovers = $product->images()->where('is_cover', true)->get();
            $path = $request->file('cover')->store('products/covers', 'public');
            $product->images()->where('is_cover', true)->delete();
            foreach ($oldCovers as $old) Storage::disk('public')->delete($old->image_path);
            $product->images()->create(['image_path' => $path, 'is_cover' => true, 'sort_order' => 0]);
        } elseif ($isNew) {
            abort(422, 'Foto cover wajib diunggah.');
        }

        $galleryFiles = $request->file('gallery', []);
        $currentGalleryCount = $product->images()->where('is_cover', false)->count();
        if ($currentGalleryCount + count($galleryFiles) > 4) {
            abort(422, 'Maksimal empat foto pendukung per produk.');
        }
        foreach ($galleryFiles as $index => $file) {
            $path = $file->store('products/gallery', 'public');
            $product->images()->create([
                'image_path' => $path,
                'is_cover' => false,
                'sort_order' => $currentGalleryCount + $index + 1,
            ]);
        }
    }

    private function authorizeOwner(Request $request, Product $product): void
    {
        abort_unless($product->seller_id === $request->user()->id, 404);
    }
}
