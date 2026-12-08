@extends('layouts.app')
@section('title', 'Katalog komoditas')
@section('content')
<div class="container">
    <div class="page-heading"><div><span class="section-kicker">PASAR HASIL TANI</span><h1>Katalog komoditas</h1><p>Temukan hasil panen dari petani yang telah terverifikasi.</p></div></div>
    <form method="GET" action="{{ route('products.index') }}" class="integration-card integration-form" style="margin-bottom:20px;grid-template-columns:2fr 1fr auto;align-items:end">
        <div class="field"><label for="q">Cari komoditas</label><input id="q" name="q" value="{{ request('q') }}" placeholder="Padi, cabai, bawang..."></div>
        <div class="field"><label for="category">Kategori</label><select id="category" name="category"><option value="">Semua kategori</option>@foreach($categories as $category)<option value="{{ $category->slug }}" @selected(request('category') === $category->slug)>{{ $category->name }}</option>@endforeach</select></div>
        <button class="btn btn-green" type="submit">Cari</button>
    </form>
    <div class="integration-grid">
        @forelse($products as $product)
            <div class="integration-span-4 integration-product-card">
                <a href="{{ route('products.show', $product) }}"><img src="{{ $product->images->firstWhere('is_cover', true) ? \Illuminate\Support\\Facades\\Storage::disk('public')->url($product->images->firstWhere('is_cover', true)->image_path) : asset('assets/img/padi-figma.jpg') }}" alt="{{ $product->name }}"></a>
                <div class="product-copy"><small class="integration-muted">{{ $product->category->name }} · {{ $product->seller->sellerProfile->store_name }}</small><h3><a href="{{ route('products.show', $product) }}">{{ $product->name }}</a></h3><strong>Rp {{ number_format((float) $product->price, 0, ',', '.') }} / {{ $product->unit }}</strong><p class="integration-muted">Stok {{ number_format((float) $product->stock, 3, ',', '.') }} {{ $product->unit }}</p></div>
            </div>
        @empty
            <div class="integration-span-12 integration-empty">Belum ada komoditas yang tersedia.</div>
        @endforelse
    </div>
    <div class="integration-pagination">{{ $products->links() }}</div>
</div>
@endsection
