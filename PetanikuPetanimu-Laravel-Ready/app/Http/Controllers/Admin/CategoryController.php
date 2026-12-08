<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\View\View;

class CategoryController extends Controller
{
    public function index(): View
    {
        return view('admin.categories', ['categories' => Category::withCount('products')->orderBy('name')->get()]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate(['name' => ['required', 'string', 'max:100', 'unique:categories,name'], 'description' => ['nullable', 'string', 'max:1000']]);
        Category::create(['name' => $data['name'], 'slug' => Str::slug($data['name']), 'description' => $data['description'] ?? null, 'is_active' => true]);
        return back()->with('success', 'Kategori berhasil ditambahkan.');
    }

    public function update(Request $request, Category $category): RedirectResponse
    {
        $data = $request->validate(['name' => ['required', 'string', 'max:100', \Illuminate\Validation\Rule::unique('categories', 'name')->ignore($category->id)], 'is_active' => ['required', 'boolean'], 'description' => ['nullable', 'string', 'max:1000']]);
        $category->update([...$data, 'slug' => Str::slug($data['name'])]);
        return back()->with('success', 'Kategori diperbarui.');
    }
}
