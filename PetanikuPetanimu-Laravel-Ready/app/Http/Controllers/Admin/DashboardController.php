<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\SellerProfile;
use App\Models\User;
use Illuminate\View\View;

class DashboardController extends Controller
{
    public function index(): View
    {
        $metrics = [
            'users' => User::count(),
            'buyers' => User::where('role', 'buyer')->count(),
            'sellers' => User::where('role', 'seller')->count(),
            'pending_sellers' => SellerProfile::where('verification_status', 'pending')->count(),
            'products' => Product::count(),
            'orders' => Order::count(),
        ];
        $latestOrders = Order::with('buyer')->latest()->take(8)->get();
        return view('admin.dashboard', compact('metrics', 'latestOrders'));
    }
}
