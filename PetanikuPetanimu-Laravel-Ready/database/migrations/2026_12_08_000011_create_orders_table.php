<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('buyer_id')->constrained('users')->restrictOnDelete();
            $table->string('order_number', 40)->unique();
            $table->decimal('grand_total', 15, 2)->default(0);
            $table->string('payment_method', 30)->default('cash_on_pickup');
            $table->string('status', 30)->default('pending')->index();
            $table->timestamps();
            $table->index(['buyer_id', 'created_at']);
        });
    }
    public function down(): void { Schema::dropIfExists('orders'); }
};
