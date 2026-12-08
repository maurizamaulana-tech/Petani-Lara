@extends('layouts.app')
@section('title', 'Profil pembeli')
@section('content')
<div class="container" style="max-width:850px"><div class="integration-card"><h1 class="integration-title">Profil pembeli</h1><form class="integration-form" method="POST" action="{{ route('buyer.profile.update') }}" enctype="multipart/form-data">@csrf @method('PUT')
    <div class="field"><label>Nama pengguna</label><input name="name" value="{{ old('name', $user->name) }}" required></div>
    <div class="field"><label>Nomor telepon</label><input name="phone" value="{{ old('phone', $user->buyerProfile?->phone) }}"></div>
    <div class="field"><label>Lokasi</label><input name="location" value="{{ old('location', $user->buyerProfile?->location) }}"></div>
    <div class="field"><label>Alamat</label><textarea name="address">{{ old('address', $user->buyerProfile?->address) }}</textarea></div>
    <div class="field"><label>Deskripsi singkat</label><textarea name="description">{{ old('description', $user->buyerProfile?->description) }}</textarea></div>
    <div class="field"><label>Foto profil</label><input type="file" name="photo" accept="image/jpeg,image/png,image/webp" data-image-preview="#buyerPhotoPreview"><img id="buyerPhotoPreview" class="integration-image-preview" src="{{ $user->profile_photo_path ? \Illuminate\Support\\Facades\\Storage::disk('public')->url($user->profile_photo_path) : '' }}" alt="Foto profil" @if(!$user->profile_photo_path) hidden @endif></div>
    <button class="btn btn-primary">Simpan profil</button>
</form></div></div>
@endsection
