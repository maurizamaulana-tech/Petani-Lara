<?php

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\View\View;

class OrderController extends Controller
{
    public function index(Request $request): View
    {
        $orders = $request->user()->orders()->with('sellerOrders.seller', 'sellerOrders.items', 'sellerOrders.payment')->latest()->paginate(10);
        return view('buyer.orders.index', compact('orders'));
    }

    public function show(Request $request, Order $order): View
    {
        abort_unless($order->buyer_id === $request->user()->id, 404);
        $order->load('sellerOrders.seller.sellerProfile', 'sellerOrders.items', 'sellerOrders.payment');
        return view('buyer.orders.show', compact('order'));
    }
}
