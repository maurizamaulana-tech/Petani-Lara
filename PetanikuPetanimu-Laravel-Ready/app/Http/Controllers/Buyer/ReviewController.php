<?php

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function store(Request $request, User $seller): RedirectResponse
    {
        abort_unless($seller->role === User::ROLE_SELLER, 404);
        $data = $request->validate([
            'rating' => ['required', 'integer', 'between:1,5'],
            'comment' => ['nullable', 'string', 'max:1000'],
        ]);

        $hasCompletedOrder = $request->user()->orders()
            ->whereHas('sellerOrders', fn ($query) => $query->where('seller_id', $seller->id)
                ->whereIn('status', ['completed']))
            ->exists();
        abort_unless($hasCompletedOrder, 403, 'Ulasan hanya dapat diberikan setelah transaksi selesai.');

        $request->user()->reviewsWritten()->updateOrCreate(
            ['seller_id' => $seller->id],
            ['rating' => $data['rating'], 'comment' => $data['comment'] ?? null],
        );

        return back()->with('success', 'Ulasan berhasil disimpan.');
    }
}
