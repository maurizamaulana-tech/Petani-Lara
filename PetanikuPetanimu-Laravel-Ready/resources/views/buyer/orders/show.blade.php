@extends('layouts.app')
@section('title', 'Detail pesanan')
@section('content')
<div class="container"><a class="text-link" href="{{ route('buyer.orders.index') }}">← Riwayat pesanan</a><h1 class="integration-title" style="margin-top:14px">{{ $order->order_number }}</h1><p class="integration-muted">Pembayaran tunai saat pengambilan · Status transaksi: {{ ucfirst($order->status) }}</p>
    @foreach($order->sellerOrders as $sellerOrder)
        <div class="integration-card" style="margin:14px 0"><h2>{{ $sellerOrder->seller->sellerProfile->store_name ?? $sellerOrder->seller->name }}</h2><p>Pengambilan: {{ $sellerOrder->pickup_date->format('d M Y') }} · {{ substr($sellerOrder->pickup_start_time,0,5) }}–{{ substr($sellerOrder->pickup_end_time,0,5) }}</p><p>Status: <span class="integration-badge">{{ ucfirst($sellerOrder->status) }}</span> · Pembayaran: {{ ucfirst($sellerOrder->payment?->status ?? 'unpaid') }}</p>@foreach($sellerOrder->items as $item)<div style="padding:10px 0;border-top:1px solid var(--line)"><strong>{{ $item->product_name }}</strong> · {{ $item->quantity }} {{ $item->unit }} · {{ ucfirst($item->status) }}<div class="integration-muted">Rp {{ number_format((float)$item->price,0,',','.') }} / {{ $item->unit }}</div></div>@endforeach</div>
    @endforeach
    <h2>Total transaksi: Rp {{ number_format((float) $order->grand_total,0,',','.') }}</h2>
</div>
@endsection
