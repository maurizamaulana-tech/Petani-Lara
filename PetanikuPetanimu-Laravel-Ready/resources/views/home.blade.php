@extends('layouts.app')
@section('title', 'Beranda')
@section('content')
<section class="container">
    <div class="integration-card" style="display:grid;grid-template-columns:1.1fr .9fr;gap:28px;align-items:center">
        <div>
            <span class="section-kicker">PASAR HASIL TANI LOKAL</span>
            <h1 class="integration-title" style="font-size:clamp(34px,5vw,54px)">Lebih dekat dari kebun ke pembeli.</h1>
            <p class="integration-muted">PetanikuPetanimu mempertemukan petani dan pembeli secara langsung. Temukan hasil panen, bandingkan harga, dan atur pengambilan dengan lebih mudah.</p>
            <div class="integration-actions"><a class="btn btn-primary" href="{{ route('products.index') }}">Jelajahi komoditas ↗</a>@guest<a class="btn btn-light" href="{{ route('register') }}">Gabung sekarang</a>@endguest</div>
        </div>
        <img src="{{ asset('assets/img/sawah.jpg') }}" alt="Hamparan sawah" style="width:100%;height:310px;object-fit:cover;border-radius:18px">
    </div>
</section>
<section class="container" style="margin-top:28px">
    <div class="section-head"><div><span class="section-kicker">PASAR LOKAL</span><h2 class="section-title">Mulai dari hasil panen pilihan</h2></div><a class="text-link" href="{{ route('products.index') }}">Lihat katalog →</a></div>
    <div class="integration-grid">
        @foreach($featuredProducts as $product)
            <div class="integration-span-4 integration-product-card">
                <a href="{{ route('products.show', $product) }}"><img src="{{ $product->images->firstWhere('is_cover', true) ? \Illuminate\Support\\Facades\\Storage::disk('public')->url($product->images->firstWhere('is_cover', true)->image_path) : asset('assets/img/padi-figma.jpg') }}" alt="{{ $product->name }}"></a>
                <div class="product-copy"><small class="integration-muted">{{ $product->category->name ?? 'Komoditas' }}</small><h3><a href="{{ route('products.show', $product) }}">{{ $product->name }}</a></h3><strong>Rp {{ number_format((float) $product->price, 0, ',', '.') }} / {{ $product->unit }}</strong></div>
            </div>
        @endforeach
    </div>
</section>
@endsection
