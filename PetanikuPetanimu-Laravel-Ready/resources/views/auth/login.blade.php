@extends('layouts.app')
@section('title', 'Masuk')
@section('content')
<div class="integration-auth-wrap">
    <div class="integration-auth-visual">
        <span class="section-kicker" style="color:#edc96f">DIRECT FARM MARKET</span>
        <strong>Lebih dekat dengan petani lokal.</strong>
        <p>Temukan hasil panen, kelola toko, dan pantau transaksi dalam satu platform.</p>
        <span class="tag">Pembeli · Petani · Administrator</span>
    </div>
    <div class="integration-auth-form">
        <span class="section-kicker">AKUN LUMBUNG TANI</span>
        <h1>Masuk ke akunmu</h1>
        <p class="integration-muted">Gunakan satu form login. Sistem akan mengenali apakah akunmu pembeli, petani, atau administrator.</p>
        <form class="integration-form" method="POST" action="{{ route('login.store') }}">
            @csrf
            <div class="field">
                <label for="username">Nama pengguna</label>
                <input id="username" name="username" type="text" value="{{ old('username') }}" autocomplete="username" required autofocus maxlength="60" placeholder="Masukkan nama pengguna">
            </div>
            <div class="field">
                <label for="password">Password</label>
                <input id="password" name="password" type="password" autocomplete="current-password" required placeholder="Masukkan password">
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:13px;color:var(--muted)">
                <input type="checkbox" name="remember" value="1" style="width:auto"> Ingat saya
            </label>
            <button class="btn btn-primary" type="submit">Masuk ↗</button>
        </form>
        <p class="integration-muted" style="margin-top:20px;font-size:13px">Belum punya akun? <a class="text-link" href="{{ route('register') }}">Daftar sebagai pembeli atau petani</a>.</p>
        <p class="helper">Administrator menggunakan username dan password admin yang dibuat melalui seeder. Tidak ada halaman login admin terpisah.</p>
    </div>
</div>
@endsection
