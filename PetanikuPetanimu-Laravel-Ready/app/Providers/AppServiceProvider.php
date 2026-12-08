<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // Registrasi service aplikasi.
    }

    public function boot(): void
    {
        // Konfigurasi global aplikasi.
    }
}
