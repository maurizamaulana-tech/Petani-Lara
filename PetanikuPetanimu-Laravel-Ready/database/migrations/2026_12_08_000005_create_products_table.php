<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('seller_id')->constrained('users')->restrictOnDelete();
            $table->foreignId('category_id')->constrained('categories')->restrictOnDelete();
            $table->string('name', 160);
            $table->text('description')->nullable();
            $table->decimal('price', 15, 2);
            $table->string('unit', 30)->default('kg');
            $table->decimal('stock', 15, 3)->default(0);
            $table->date('harvest_date')->nullable();
            $table->string('status', 20)->default('draft')->index();
            $table->timestamps();
            $table->index(['status', 'category_id']);
            $table->index(['seller_id', 'status']);
        });
    }
    public function down(): void { Schema::dropIfExists('products'); }
};
