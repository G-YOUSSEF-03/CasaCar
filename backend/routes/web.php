<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn () => response()->json([
    'name' => 'CasaCar API',
    'status' => 'ok',
]));
