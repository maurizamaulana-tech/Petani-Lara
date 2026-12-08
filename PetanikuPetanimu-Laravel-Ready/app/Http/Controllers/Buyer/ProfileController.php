<?php

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\View\View;

class ProfileController extends Controller
{
    public function edit(Request $request): View
    {
        return view('buyer.profile', ['user' => $request->user()->load('buyerProfile')]);
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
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
            $user->profile_photo_path = $request->file('photo')->store('profiles/buyers', 'public');
        }
        $user->save();
        $user->buyerProfile()->updateOrCreate([], [
            'phone' => $data['phone'] ?? null,
            'location' => $data['location'] ?? null,
            'address' => $data['address'] ?? null,
            'description' => $data['description'] ?? null,
        ]);

        return back()->with('success', 'Profil pembeli berhasil diperbarui.');
    }
}
