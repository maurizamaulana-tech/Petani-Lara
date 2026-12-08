@extends('layouts.app')
@section('title', 'Semua transaksi')
@section('content')
<div class="container"><h1 class="integration-title">Seluruh transaksi</h1><div class="integration-table-wrap"><table class="integration-table"><thead><tr><th>Nomor</th><th>Pembeli</th><th>Total</th><th>Status</th><th>Tanggal</th><th></th></tr></thead><tbody>@forelse($orders as $order)<tr><td>{{ $order->order_number }}</td><td>{{ $order->buyer->name }}</td><td>Rp {{ number_format((float)$order->grand_total,0,',','.') }}</td><td>{{ ucfirst($order->status) }}</td><td>{{ $order->created_at->format('d M Y') }}</td><td><a class="text-link" href="{{ route('admin.orders.show',$order) }}">Detail</a></td></tr>@empty<tr><td colspan="6">Belum ada transaksi.</td></tr>@endforelse</tbody></table></div><div class="integration-pagination">{{ $orders->links() }}</div></div>
@endsection
