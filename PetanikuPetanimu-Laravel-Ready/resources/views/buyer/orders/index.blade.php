@extends('layouts.app')
@section('title', 'Riwayat pesanan')
@section('content')
<div class="container"><h1 class="integration-title">Riwayat pesanan</h1><div class="integration-table-wrap"><table class="integration-table"><thead><tr><th>Nomor transaksi</th><th>Tanggal</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>@forelse($orders as $order)<tr><td>{{ $order->order_number }}</td><td>{{ $order->created_at->format('d M Y H:i') }}</td><td>Rp {{ number_format((float) $order->grand_total,0,',','.') }}</td><td>{{ ucfirst($order->status) }}</td><td><a class="text-link" href="{{ route('buyer.orders.show',$order) }}">Detail</a></td></tr>@empty<tr><td colspan="5">Belum ada pesanan.</td></tr>@endforelse</tbody></table></div><div class="integration-pagination">{{ $orders->links() }}</div></div>
@endsection
