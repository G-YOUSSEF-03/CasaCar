<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('offers', function (Blueprint $table): void {
            if (! Schema::hasColumn('offers', 'code')) {
                $table->string('code')->nullable()->unique()->after('title');
            }

            if (! Schema::hasColumn('offers', 'description')) {
                $table->text('description')->nullable()->after('code');
            }

            if (! Schema::hasColumn('offers', 'discount_value')) {
                $table->decimal('discount_value', 10, 2)->nullable()->after('discount_percent');
            }

            if (! Schema::hasColumn('offers', 'usage_limit')) {
                $table->unsignedInteger('usage_limit')->nullable()->after('status');
            }

            if (! Schema::hasColumn('offers', 'minimum_amount')) {
                $table->decimal('minimum_amount', 10, 2)->nullable()->after('usage_limit');
            }

            if (! Schema::hasColumn('offers', 'applicable_categories')) {
                $table->json('applicable_categories')->nullable()->after('minimum_amount');
            }
        });
    }

    public function down(): void
    {
        Schema::table('offers', function (Blueprint $table): void {
            if (Schema::hasColumn('offers', 'applicable_categories')) {
                $table->dropColumn('applicable_categories');
            }

            if (Schema::hasColumn('offers', 'minimum_amount')) {
                $table->dropColumn('minimum_amount');
            }

            if (Schema::hasColumn('offers', 'usage_limit')) {
                $table->dropColumn('usage_limit');
            }

            if (Schema::hasColumn('offers', 'discount_value')) {
                $table->dropColumn('discount_value');
            }

            if (Schema::hasColumn('offers', 'description')) {
                $table->dropColumn('description');
            }

            if (Schema::hasColumn('offers', 'code')) {
                $table->dropUnique('offers_code_unique');
                $table->dropColumn('code');
            }
        });
    }
};
