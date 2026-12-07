<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cars', function (Blueprint $table) {
            $table->id();
            $table->string('brand');
            $table->string('model');
            $table->unsignedSmallInteger('year');
            $table->string('matricule')->unique();
            $table->decimal('price_per_day', 10, 2);
            $table->string('image')->nullable();
            $table->string('status')->default('available');
            $table->foreignId('category_id')->constrained()->cascadeOnDelete();
            $table->foreignId('agency_id')->constrained()->cascadeOnDelete();
            $table->string('fuel')->nullable();
            $table->string('transmission')->nullable();
            $table->unsignedTinyInteger('seats')->nullable();
            $table->unsignedTinyInteger('bags')->nullable();
            $table->unsignedTinyInteger('doors')->nullable();
            $table->string('power')->nullable();
            $table->string('consumption')->nullable();
            $table->text('description')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cars');
    }
};
