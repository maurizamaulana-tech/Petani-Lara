<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Contracts\View\View;

class HomeController extends Controller
{
    public function index(): View
    {
        $featuredProducts = Product::with(['category', 'seller.sellerProfile', 'images'])
            ->where('status', 'active')
            ->whereHas('seller', fn ($query) => $query->where('is_active', true)
                ->whereHas('sellerProfile', fn ($profile) => $profile->where('verification_status', 'verified')))
            ->latest()
            ->take(3)
            ->get();

        return view('home', compact('featuredProducts'));
    }
}
