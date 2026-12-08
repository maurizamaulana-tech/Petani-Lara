@extends('layouts.app')
@section('title', 'Keranjang')
@section('content')
<div class="container"><h1 class="integration-title">Keranjang belanja</h1>
    @forelse($cart->items as $item)
        <div class="integration-card" style="margin:14px 0;display:flex;gap:18px;align-items:center;flex-wrap:wrap">
            <div style="flex:1;min-width:200px"><strong>{{ $item->product->name }}</strong><p class="integration-muted">Petani: {{ $item->product->seller->sellerProfile->store_name }}</p><p>Rp {{ number_format((float) $item->product->price, 0, ',', '.') }} / {{ $item->product->unit }}</p></div>
            <form class="integration-inline-form" method="POST" action="{{ route('buyer.cart.items.update', $item) }}">@csrf @method('PATCH')<input name="quantity" type="number" min="0.001" step="0.001" value="{{ $item->quantity }}" style="width:90px"><input name="pickup_date" type="date" value="{{ optional($item->pickup_date)->format('Y-m-d') }}" required><input name="pickup_start_time" type="time" value="{{ substr((string) $item->pickup_start_time,0,5) }}" required><input name="pickup_end_time" type="time" value="{{ substr((string) $item->pickup_end_time,0,5) }}" required><button class="btn btn-light btn-small">Simpan</button></form>
            <form method="POST" action="{{ route('buyer.cart.items.destroy', $item) }}">@csrf @method('DELETE')<button class="btn btn-light btn-small" data-confirm="Hapus produk dari keranjang?">Hapus</button></form>
        </div>
    @empty
        <div class="integration-empty">Keranjangmu masih kosong. <a class="text-link" href="{{ route('products.index') }}">Lihat komoditas</a></div>
    @endforelse
    @if($cart->items->isNotEmpty())<div class="integration-card"><p class="integration-muted">Metode pembayaran: tunai saat pengambilan. Pesanan dari beberapa petani akan dipisahkan otomatis.</p><form method="POST" action="{{ route('buyer.checkout') }}">@csrf<button class="btn btn-primary" data-confirm="Buat pesanan dari seluruh isi keranjang?">Checkout sekarang</button></form></div>@endif
</div>
@endsection
