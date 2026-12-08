<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\View\View;

class OrderController extends Controller
{
    public function index(): View
    {
        $orders = Order::with('buyer', 'sellerOrders.seller', 'sellerOrders.payment')->latest()->paginate(20);
        return view('admin.orders', compact('orders'));
    }

    public function show(Order $order): View
    {
        $order->load('buyer', 'sellerOrders.seller', 'sellerOrders.items', 'sellerOrders.payment');
        return view('admin.order-show', compact('order'));
    }
}
