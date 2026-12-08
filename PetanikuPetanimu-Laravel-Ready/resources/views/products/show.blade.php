@extends('layouts.app')
@section('title', $product->name)
@section('content')
<div class="container">
    <a class="text-link" href="{{ route('products.index') }}">← Kembali ke katalog</a>
    <div class="integration-grid" style="margin-top:18px">
        <div class="integration-span-6 integration-card">
            @php($cover = $product->images->firstWhere('is_cover', true))
            <img id="mainProductImage" src="{{ $cover ? \Illuminate\Support\\Facades\\Storage::disk('public')->url($cover->image_path) : asset('assets/img/padi-figma.jpg') }}" alt="{{ $product->name }}" style="width:100%;height:360px;object-fit:cover;border-radius:16px">
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
                @foreach($product->images as $image)
                    <button type="button" class="btn btn-light" data-gallery-src="{{ \Illuminate\Support\\Facades\\Storage::disk('public')->url($image->image_path) }}">Foto {{ $loop->iteration }}</button>
                @endforeach
            </div>
        </div>
        <div class="integration-span-6 integration-card">
            <span class="integration-badge">{{ $product->category->name }}</span>
            <h1 class="integration-title" style="margin-top:12px">{{ $product->name }}</h1>
            <p class="integration-muted">Petani: {{ $product->seller->sellerProfile->store_name }}</p>
            <h2>Rp {{ number_format((float) $product->price, 0, ',', '.') }} <small>/ {{ $product->unit }}</small></h2>
            <p>{{ $product->description }}</p>
            <p class="integration-muted">Stok tersedia: {{ number_format((float) $product->stock, 3, ',', '.') }} {{ $product->unit }}</p>
            @auth
                @if(auth()->user()->role === 'buyer')
                    <form class="integration-form" method="POST" action="{{ route('buyer.cart.items.store') }}">
                        @csrf
                        <input type="hidden" name="product_id" value="{{ $product->id }}">
                        <div class="field"><label for="quantity">Jumlah ({{ $product->unit }})</label><input id="quantity" name="quantity" type="number" step="0.001" min="0.001" max="{{ $product->stock }}" required value="1"></div>
                        <div class="field"><label for="pickup_date">Tanggal pengambilan</label><input id="pickup_date" name="pickup_date" type="date" min="{{ now()->toDateString() }}" required></div>
                        <div class="integration-grid"><div class="field integration-span-6"><label for="pickup_start_time">Mulai</label><input id="pickup_start_time" name="pickup_start_time" type="time" required></div><div class="field integration-span-6"><label for="pickup_end_time">Selesai</label><input id="pickup_end_time" name="pickup_end_time" type="time" required></div></div>
                        <button class="btn btn-primary" type="submit">Tambah ke keranjang</button>
                    </form>
                @else
                    <p class="integration-muted">Login sebagai pembeli untuk memesan komoditas.</p>
                @endif
            @else
                <a class="btn btn-primary" href="{{ route('login') }}">Masuk untuk memesan</a>
            @endauth
        </div>
    </div>
</div>
@endsection
@push('scripts')
<script>
document.addEventListener('click', event => {
    const button = event.target.closest('[data-gallery-src]');
    if (button) document.getElementById('mainProductImage').src = button.dataset.gallerySrc;
});
</script>
@endpush
