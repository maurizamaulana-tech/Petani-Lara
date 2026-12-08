@extends('layouts.app')
@section('title', 'Daftar akun')
@section('content')
<div class="container" style="max-width:760px">
    <div class="integration-card">
        <span class="section-kicker">AKUN LUMBUNG TANI</span>
        <h1 class="integration-title">Buat akun baru</h1>
        <p class="integration-muted">Pendaftaran umum hanya untuk pembeli atau petani. Akun administrator dibuat secara khusus.</p>
        <form class="integration-form" method="POST" action="{{ route('register.store') }}" enctype="multipart/form-data">
            @csrf
            <div class="field">
                <label for="role">Jenis akun</label>
                <select id="role" name="role" required>
                    <option value="buyer" @selected(old('role', 'buyer') === 'buyer')>Pembeli</option>
                    <option value="seller" @selected(old('role') === 'seller')>Petani / Penjual</option>
                </select>
            </div>
            <div class="integration-grid">
                <div class="field integration-span-6"><label for="name">Nama lengkap</label><input id="name" name="name" value="{{ old('name') }}" required maxlength="120"></div>
                <div class="field integration-span-6"><label for="username">Nama pengguna</label><input id="username" name="username" value="{{ old('username') }}" required minlength="3" maxlength="60"></div>
                <div class="field integration-span-6"><label for="email">Email (opsional)</label><input id="email" name="email" type="email" value="{{ old('email') }}"></div>
                <div class="field integration-span-6"><label for="phone">Nomor telepon</label><input id="phone" name="phone" value="{{ old('phone') }}"></div>
                <div class="field integration-span-12" id="storeNameField"><label for="store_name">Nama toko / usaha petani</label><input id="store_name" name="store_name" value="{{ old('store_name') }}"></div>
                <div class="field integration-span-12"><label for="location">Lokasi / desa</label><input id="location" name="location" value="{{ old('location') }}"></div>
                <div class="field integration-span-6"><label for="password">Password</label><input id="password" name="password" type="password" minlength="8" required autocomplete="new-password"></div>
                <div class="field integration-span-6"><label for="password_confirmation">Konfirmasi password</label><input id="password_confirmation" name="password_confirmation" type="password" minlength="8" required autocomplete="new-password"></div>
                <div class="field integration-span-12"><label for="photo">Foto profil (opsional)</label><input id="photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" data-image-preview="#photoPreview"><small class="integration-muted">JPG, PNG, WebP · maksimal 6 MB</small><img id="photoPreview" class="integration-image-preview" alt="Pratinjau foto" hidden></div>
            </div>
            <div class="integration-actions"><button class="btn btn-primary" type="submit">Buat akun ↗</button><a class="btn btn-light" href="{{ route('login') }}">Kembali ke login</a></div>
        </form>
    </div>
</div>
@push('scripts')
<script>
document.addEventListener('DOMContentLoaded', () => {
    const role = document.getElementById('role');
    const storeName = document.getElementById('storeNameField');
    const toggleStoreName = () => { storeName.hidden = role.value !== 'seller'; };
    role.addEventListener('change', toggleStoreName);
    toggleStoreName();
});
</script>
@endpush
@endsection
