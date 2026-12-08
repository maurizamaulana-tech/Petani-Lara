@extends('layouts.app')
@section('title', 'Detail transaksi admin')
@section('content')
<div class="container"><a class="text-link" href="{{ route('admin.orders.index') }}">← Seluruh transaksi</a><h1 class="integration-title" style="margin-top:14px">{{ $order->order_number }}</h1><p>Pembeli: {{ $order->buyer->name }} · Total Rp {{ number_format((float)$order->grand_total,0,',','.') }}</p>@foreach($order->sellerOrders as $sellerOrder)<div class="integration-card" style="margin:14px 0"><h2>{{ $sellerOrder->seller->sellerProfile->store_name ?? $sellerOrder->seller->name }}</h2><p>{{ $sellerOrder->seller_order_number }} · {{ $sellerOrder->pickup_date->format('d M Y') }} · {{ ucfirst($sellerOrder->status) }}</p><p>Pembayaran: {{ ucfirst($sellerOrder->payment?->status ?? 'unpaid') }}</p>@foreach($sellerOrder->items as $item)<p>{{ $item->product_name }} · {{ $item->quantity }} {{ $item->unit }} · {{ ucfirst($item->status) }}</p>@endforeach</div>@endforeach</div>
@endsection
