<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            'Padi', 'Cabai', 'Bawang', 'Jagung', 'Sayuran', 'Buah-buahan',
            'Umbi-umbian', 'Kacang-kacangan', 'Rempah-rempah', 'Perkebunan', 'Hasil kebun lainnya',
        ];

        foreach ($categories as $name) {
            Category::updateOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name, 'is_active' => true],
            );
        }
    }
}
