<?php

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use Illuminate\Contracts\View\View;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request): View
    {
        $user = $request->user();
        $recentOrders = $user->orders()->with('sellerOrders.items')->latest()->take(5)->get();
        return view('buyer.dashboard', compact('user', 'recentOrders'));
    }
}
