<?php

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use App\Services\CheckoutService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class CheckoutController extends Controller
{
    public function store(Request $request, CheckoutService $checkout): RedirectResponse
    {
        try {
            $order = $checkout->checkout($request->user());
        } catch (ValidationException $exception) {
            throw $exception;
        }

        return redirect()->route('buyer.orders.show', $order)
            ->with('success', 'Pesanan berhasil dibuat. Pembayaran dilakukan saat pengambilan.');
    }
}
