<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('archived_review_duplicates', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('original_review_id')->unique();
            $table->foreignId('user_id')->nullable()->constrained()->cascadeOnDelete();
            $table->foreignId('car_id')->constrained()->cascadeOnDelete();
            $table->unsignedTinyInteger('rating');
            $table->text('comment')->nullable();
            $table->timestamp('created_at')->nullable();
            $table->timestamp('updated_at')->nullable();
            $table->timestamp('archived_at')->useCurrent();
        });

        $duplicates = DB::table('reviews')
            ->whereNotNull('user_id')
            ->orderByDesc('id')
            ->get()
            ->groupBy(fn (object $review): string => $review->user_id.'-'.$review->car_id)
            ->flatMap(fn ($reviews) => $reviews->skip(1));

        foreach ($duplicates as $review) {
            DB::table('archived_review_duplicates')->insertOrIgnore([
                'original_review_id' => $review->id,
                'user_id' => $review->user_id,
                'car_id' => $review->car_id,
                'rating' => $review->rating,
                'comment' => $review->comment,
                'created_at' => $review->created_at,
                'updated_at' => $review->updated_at,
            ]);
        }

        if ($duplicates->isNotEmpty()) {
            DB::table('reviews')
                ->whereIn('id', $duplicates->pluck('id')->all())
                ->delete();
        }

        Schema::table('reviews', function (Blueprint $table): void {
            $table->unique(['user_id', 'car_id'], 'reviews_user_id_car_id_unique');
        });
    }

    public function down(): void
    {
        Schema::table('reviews', function (Blueprint $table): void {
            $table->dropUnique('reviews_user_id_car_id_unique');
        });

        if (Schema::hasTable('archived_review_duplicates')) {
            DB::table('archived_review_duplicates')
                ->orderBy('original_review_id')
                ->get()
                ->each(function (object $review): void {
                    DB::table('reviews')->insertOrIgnore([
                        'id' => $review->original_review_id,
                        'user_id' => $review->user_id,
                        'car_id' => $review->car_id,
                        'rating' => $review->rating,
                        'comment' => $review->comment,
                        'created_at' => $review->created_at,
                        'updated_at' => $review->updated_at,
                    ]);
                });

            Schema::dropIfExists('archived_review_duplicates');
        }
    }
};
