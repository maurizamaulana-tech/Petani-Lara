<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $admin = config('petaniku.admin');
        $password = (string) ($admin['password'] ?? '');
        $username = (string) ($admin['username'] ?? 'admin');

        if (strlen($password) < 12) {
            throw new RuntimeException('Set ADMIN_PASSWORD minimal 12 karakter di .env sebelum menjalankan AdminUserSeeder.');
        }

        $existing = User::where('username', $username)->first();
        if ($existing && $existing->role !== User::ROLE_ADMIN) {
            throw new RuntimeException('ADMIN_USERNAME sudah digunakan akun non-admin. Pilih username admin yang berbeda.');
        }

        User::updateOrCreate(
            ['username' => $username],
            [
                'name' => $admin['name'] ?? 'Administrator Petaniku',
                'email' => $admin['email'] ?? 'admin@petaniku.local',
                'password' => $password,
                'role' => User::ROLE_ADMIN,
                'is_active' => true,
            ],
        );
    }
}
