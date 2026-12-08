<?php

namespace App\Services;

use App\Models\OrderItem;
use App\Models\OrderStatusHistory;
use App\Models\SellerOrder;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class OrderStatusService
{
    private const TRANSITIONS = [
        'pending' => ['accepted', 'rejected'],
        'accepted' => ['ready', 'rejected'],
        'ready' => ['completed'],
        'completed' => [],
        'rejected' => [],
    ];

    public function changeStatus(User $seller, SellerOrder $sellerOrder, OrderItem $item, string $newStatus, ?string $note = null): void
    {
        DB::transaction(function () use ($seller, $sellerOrder, $item, $newStatus, $note) {
            $sellerOrder = SellerOrder::whereKey($sellerOrder->id)->lockForUpdate()->firstOrFail();
            $item = OrderItem::whereKey($item->id)->lockForUpdate()->firstOrFail();

            if ($sellerOrder->seller_id !== $seller->id || $item->seller_order_id !== $sellerOrder->id) {
                abort(404);
            }

            $oldStatus = $item->status;
            if (!in_array($newStatus, self::TRANSITIONS[$oldStatus] ?? [], true)) {
                throw ValidationException::withMessages(['status' => 'Perubahan status tersebut tidak diperbolehkan.']);
            }

            $item->update(['status' => $newStatus]);
            OrderStatusHistory::create([
                'order_item_id' => $item->id,
                'changed_by' => $seller->id,
                'old_status' => $oldStatus,
                'new_status' => $newStatus,
                'note' => $note,
            ]);

            $payment = $sellerOrder->payment;
            if ($newStatus === 'rejected') {
                if ($item->product_id) {
                    $item->product()->lockForUpdate()->first()?->increment('stock', $item->quantity);
                }
                if ($payment) {
                    $payment->decrement('amount', $item->subtotal);
                    if ((float) $payment->fresh()->amount <= 0) {
                        $payment->update(['amount' => 0, 'status' => 'cancelled']);
                    }
                }
            }

            $items = $sellerOrder->items()->get();
            $statuses = $items->pluck('status');
            $allResolved = $statuses->every(fn ($status) => in_array($status, ['completed', 'rejected'], true));

            $sellerOrderStatus = match (true) {
                $allResolved && $statuses->contains('completed') => 'completed',
                $allResolved => 'rejected',
                $statuses->contains('ready') => 'ready',
                $statuses->contains('accepted') => 'processing',
                default => 'pending',
            };
            $sellerOrder->update(['status' => $sellerOrderStatus]);

            if ($allResolved && $payment && (float) $payment->fresh()->amount > 0) {
                $payment->update([
                    'status' => 'paid',
                    'paid_at' => now(),
                    'received_by' => $seller->id,
                ]);
            }

            $parent = $sellerOrder->order;
            $sellerStatuses = $parent->sellerOrders()->pluck('status');
            $parentFinished = $sellerStatuses->every(fn ($status) => in_array($status, ['completed', 'rejected'], true));
            $parentStatus = match (true) {
                $parentFinished && $sellerStatuses->contains('completed') => 'completed',
                $parentFinished => 'rejected',
                $sellerStatuses->contains('processing') || $sellerStatuses->contains('ready') => 'processing',
                default => 'pending',
            };
            $parent->update(['status' => $parentStatus]);
        }, 3);
    }
}
