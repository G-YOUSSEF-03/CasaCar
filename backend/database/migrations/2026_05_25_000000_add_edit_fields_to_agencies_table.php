<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('agencies', function (Blueprint $table): void {
            if (! Schema::hasColumn('agencies', 'services')) {
                $table->json('services')->nullable()->after('opening_hours');
            }

            if (! Schema::hasColumn('agencies', 'description')) {
                $table->text('description')->nullable()->after('services');
            }
        });
    }

    public function down(): void
    {
        Schema::table('agencies', function (Blueprint $table): void {
            if (Schema::hasColumn('agencies', 'description')) {
                $table->dropColumn('description');
            }

            if (Schema::hasColumn('agencies', 'services')) {
                $table->dropColumn('services');
            }
        });
    }
};
