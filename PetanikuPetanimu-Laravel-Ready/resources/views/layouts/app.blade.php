<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#24382e">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'Lumbung Tani Digital') | PetanikuPetanimu</title>
    <link rel="stylesheet" href="{{ asset('assets/css/app.css') }}">
    <link rel="stylesheet" href="{{ asset('assets/css/integration.css') }}">
    @stack('head')
</head>
<body>
<header class="topbar">
    <div class="nav-wrap">
        <a class="brand" href="{{ route('home') }}" aria-label="Lumbung Tani Digital">
            <div class="brand-mark"><span aria-hidden="true">🌾</span></div>
            <div class="brand-name">Lumbung Tani<small>Digital Market</small></div>
        </a>
        <nav class="primary-nav">
            <a href="{{ route('home') }}">Beranda</a>
            <a href="{{ route('products.index') }}">Komoditas</a>
            @auth
                @if(auth()->user()->role === 'buyer')
                    <a href="{{ route('buyer.orders.index') }}">Pesanan</a>
                @elseif(auth()->user()->role === 'seller')
                    <a href="{{ route('seller.products.index') }}">Produk saya</a>
                    <a href="{{ route('seller.orders.index') }}">Pesanan masuk</a>
                @elseif(auth()->user()->role === 'admin')
                    <a href="{{ route('admin.dashboard') }}">Dashboard admin</a>
                @endif
            @endauth
        </nav>
        <div class="nav-actions">
            @auth
                <span class="integration-user-chip">{{ auth()->user()->name }} · {{ ucfirst(auth()->user()->role) }}</span>
                <form method="POST" action="{{ route('logout') }}">
                    @csrf
                    <button class="btn btn-light btn-small" type="submit">Keluar</button>
                </form>
            @else
                <a class="btn btn-light btn-small" href="{{ route('login') }}">Masuk</a>
                <a class="btn btn-primary btn-small" href="{{ route('register') }}">Daftar</a>
            @endauth
        </div>
    </div>
</header>

@if (session('success'))
    <div class="container integration-alert integration-success" role="status">{{ session('success') }}</div>
@endif
@if ($errors->any())
    <div class="container integration-alert integration-error" role="alert">
        <strong>Periksa kembali data yang dimasukkan.</strong>
        <ul>@foreach ($errors->all() as $error)<li>{{ $error }}</li>@endforeach</ul>
    </div>
@endif

<main class="integration-main">
    @yield('content')
</main>

<footer class="integration-footer">
    <div class="container footer-bottom">
        <span>© {{ date('Y') }} Lumbung Tani Digital · PetanikuPetanimu</span>
        <span>Pasar hasil panen lokal 🌱</span>
    </div>
</footer>
<script src="{{ asset('assets/js/integration.js') }}" defer></script>
@stack('scripts')
</body>
</html>
