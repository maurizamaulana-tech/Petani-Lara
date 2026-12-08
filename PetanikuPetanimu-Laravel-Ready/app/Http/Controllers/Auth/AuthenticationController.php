<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\BuyerProfile;
use App\Models\Cart;
use App\Models\SellerProfile;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class AuthenticationController extends Controller
{
    public function showLogin(): View
    {
        return view('auth.login');
    }

    public function login(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'username' => ['required', 'string', 'max:60'],
            'password' => ['required', 'string'],
        ]);

        $credentials['is_active'] = true;

        if (!Auth::attempt($credentials, $request->boolean('remember'))) {
            return back()
                ->withErrors(['username' => 'Nama pengguna atau password tidak sesuai, atau akun sedang nonaktif.'])
                ->onlyInput('username');
        }

        $request->session()->regenerate();

        return redirect($this->dashboardFor($request->user()));
    }

    public function showRegister(): View
    {
        return view('auth.register');
    }

    public function register(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'username' => ['required', 'alpha_dash', 'min:3', 'max:60', 'unique:users,username'],
            'email' => ['nullable', 'email', 'max:255', 'unique:users,email'],
            'role' => ['required', Rule::in([User::ROLE_BUYER, User::ROLE_SELLER])],
            'phone' => ['nullable', 'string', 'max:30'],
            'location' => ['nullable', 'string', 'max:255'],
            'store_name' => ['required_if:role,seller', 'nullable', 'string', 'max:150'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:6144'],
        ]);

        $user = DB::transaction(function () use ($request, $data): User {
            $photoPath = $request->file('photo')?->store(
                $data['role'] === User::ROLE_SELLER ? 'profiles/sellers' : 'profiles/buyers',
                'public'
            );

            $user = User::create([
                'name' => $data['name'],
                'username' => $data['username'],
                'email' => $data['email'] ?? null,
                'password' => $data['password'],
                'role' => $data['role'],
                'is_active' => true,
                'profile_photo_path' => $photoPath,
            ]);

            if ($user->role === User::ROLE_BUYER) {
                BuyerProfile::create([
                    'user_id' => $user->id,
                    'phone' => $data['phone'] ?? null,
                    'location' => $data['location'] ?? null,
                ]);
                Cart::create(['buyer_id' => $user->id]);
            } else {
                SellerProfile::create([
                    'user_id' => $user->id,
                    'store_name' => $data['store_name'],
                    'phone' => $data['phone'] ?? null,
                    'location' => $data['location'] ?? null,
                    'verification_status' => 'pending',
                ]);
            }

            return $user;
        });

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route($user->role.'.dashboard')
            ->with('success', $user->role === 'seller'
                ? 'Akun petani berhasil dibuat. Profil toko menunggu verifikasi admin.'
                : 'Akun pembeli berhasil dibuat.');
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('home')->with('success', 'Kamu sudah keluar dari akun.');
    }

    private function dashboardFor(User $user): string
    {
        return match ($user->role) {
            User::ROLE_ADMIN => route('admin.dashboard'),
            User::ROLE_SELLER => route('seller.dashboard'),
            default => route('buyer.dashboard'),
        };
    }
}
