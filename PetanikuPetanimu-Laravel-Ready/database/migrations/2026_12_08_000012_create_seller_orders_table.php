<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('seller_orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained()->cascadeOnDelete();
            $table->foreignId('seller_id')->constrained('users')->restrictOnDelete();
            $table->string('seller_order_number', 50)->unique();
            $table->date('pickup_date');
            $table->time('pickup_start_time');
            $table->time('pickup_end_time');
            $table->decimal('subtotal', 15, 2)->default(0);
            $table->string('status', 30)->default('pending')->index();
            $table->timestamps();
            $table->unique(['order_id', 'seller_id', 'pickup_date', 'pickup_start_time', 'pickup_end_time'], 'seller_order_slot_unique');
            $table->index(['seller_id', 'created_at']);
        });
    }
    public function down(): void { Schema::dropIfExists('seller_orders'); }
};
