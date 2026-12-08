<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\View\View;

class DashboardController extends Controller
{
    public function index(Request $request): View
    {
        $seller = $request->user();
        $products = $seller->products()->with('category', 'images')->latest()->take(6)->get();
        $incomingCount = OrderItem::whereHas('sellerOrder', fn ($query) => $query->where('seller_id', $seller->id))->count();
        $pendingCount = OrderItem::whereHas('sellerOrder', fn ($query) => $query->where('seller_id', $seller->id))->where('status', 'pending')->count();
        return view('seller.dashboard', compact('seller', 'products', 'incomingCount', 'pendingCount'));
    }
}
