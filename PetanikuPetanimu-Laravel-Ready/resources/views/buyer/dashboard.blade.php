@extends('layouts.app')
@section('title', 'Dashboard pembeli')
@section('content')
<div class="container">
    <div class="page-heading"><div><span class="section-kicker">AKUN PEMBELI</span><h1>Halo, {{ $user->name }}</h1><p>Pantau pesanan dan temukan hasil panen yang kamu butuhkan.</p></div></div>
    <div class="integration-actions"><a class="btn btn-primary" href="{{ route('products.index') }}">Cari komoditas</a><a class="btn btn-light" href="{{ route('buyer.cart') }}">Keranjang</a><a class="btn btn-light" href="{{ route('buyer.orders.index') }}">Riwayat pesanan</a><a class="btn btn-light" href="{{ route('buyer.profile.edit') }}">Edit profil</a></div>
    <div class="integration-card" style="margin-top:22px"><h2>Pesanan terbaru</h2>@forelse($recentOrders as $order)<p><a class="text-link" href="{{ route('buyer.orders.show', $order) }}">{{ $order->order_number }}</a> · Rp {{ number_format((float) $order->grand_total, 0, ',', '.') }} · {{ ucfirst($order->status) }}</p>@empty<p class="integration-muted">Belum ada pesanan.</p>@endforelse</div>
</div>
@endsection
