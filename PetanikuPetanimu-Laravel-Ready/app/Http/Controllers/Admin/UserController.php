<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class UserController extends Controller
{
    public function index(Request $request): View
    {
        $users = User::with('sellerProfile')->when($request->filled('role'), fn ($query) => $query->where('role', $request->string('role')->toString()))->latest()->paginate(20);
        return view('admin.users', compact('users'));
    }

    public function updateStatus(Request $request, User $user): RedirectResponse
    {
        abort_if($user->role === User::ROLE_ADMIN, 403, 'Status akun admin tidak diubah dari daftar pengguna.');
        $data = $request->validate(['is_active' => ['required', 'boolean']]);
        $user->update(['is_active' => $data['is_active']]);
        return back()->with('success', 'Status akun berhasil diperbarui.');
    }

    public function verifySeller(Request $request, User $user): RedirectResponse
    {
        abort_unless($user->role === User::ROLE_SELLER, 404);
        $data = $request->validate(['verification_status' => ['required', 'in:verified,rejected,pending']]);
        $user->sellerProfile()->updateOrCreate([], ['verification_status' => $data['verification_status']]);
        if ($data['verification_status'] === 'verified') {
            $user->products()->where('status', 'draft')->update(['status' => 'active']);
        } else {
            $user->products()->where('status', 'active')->update(['status' => 'inactive']);
        }
        return back()->with('success', 'Status verifikasi petani berhasil diperbarui.');
    }
}
