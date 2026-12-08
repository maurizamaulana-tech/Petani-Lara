<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use App\Models\SellerOrder;
use App\Services\OrderStatusService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class OrderController extends Controller
{
    public function index(Request $request): View
    {
        $orders = SellerOrder::where('seller_id', $request->user()->id)
            ->with('order.buyer', 'items', 'payment')
            ->latest()->paginate(15);
        return view('seller.orders.index', compact('orders'));
    }

    public function show(Request $request, SellerOrder $sellerOrder): View
    {
        $this->authorizeSeller($request, $sellerOrder);
        $sellerOrder->load('order.buyer', 'items.product', 'items.statusHistories.user', 'payment');
        return view('seller.orders.show', compact('sellerOrder'));
    }

    public function updateItemStatus(Request $request, SellerOrder $sellerOrder, OrderItem $item, OrderStatusService $service): RedirectResponse
    {
        $this->authorizeSeller($request, $sellerOrder);
        abort_unless($item->seller_order_id === $sellerOrder->id, 404);
        $data = $request->validate([
            'status' => ['required', 'in:accepted,ready,completed,rejected'],
            'note' => ['nullable', 'string', 'max:500'],
        ]);
        $service->changeStatus($request->user(), $sellerOrder, $item, $data['status'], $data['note'] ?? null);
        return back()->with('success', 'Status item pesanan diperbarui.');
    }

    private function authorizeSeller(Request $request, SellerOrder $sellerOrder): void
    {
        abort_unless($sellerOrder->seller_id === $request->user()->id, 404);
    }
}
