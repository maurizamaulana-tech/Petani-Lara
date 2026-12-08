<?php

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

class ProfileController extends Controller
{
    public function edit(Request $request): View
    {
        return view('seller.profile', ['seller' => $request->user()->load('sellerProfile')]);
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'store_name' => ['required', 'string', 'max:150'],
            'phone' => ['nullable', 'string', 'max:30'],
            'location' => ['nullable', 'string', 'max:255'],
            'address' => ['nullable', 'string', 'max:1000'],
            'description' => ['nullable', 'string', 'max:1000'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:6144'],
        ]);
        $user = $request->user();
        $user->name = $data['name'];
        if ($request->hasFile('photo')) {
            if ($user->profile_photo_path) Storage::disk('public')->delete($user->profile_photo_path);
            $user->profile_photo_path = $request->file('photo')->store('profiles/sellers', 'public');
        }
        $user->save();
        $user->sellerProfile()->updateOrCreate([], [
            'store_name' => $data['store_name'],
            'phone' => $data['phone'] ?? null,
            'location' => $data['location'] ?? null,
            'address' => $data['address'] ?? null,
            'description' => $data['description'] ?? null,
        ]);
        return back()->with('success', 'Profil toko berhasil diperbarui.');
    }
}
