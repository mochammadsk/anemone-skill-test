<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\DashboardController;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Head Office
    Route::get('/dashboard', [DashboardController::class, 'index'])->middleware('role:Head Office');
    Route::post('/products', [ProductController::class, 'store'])->middleware('role:Head Office');
    Route::patch('/orders/{id}/status', [OrderController::class, 'updateStatus'])->middleware('role:Head Office');

    // Outlet
    Route::post('/orders', [OrderController::class, 'store'])->middleware('role:Outlet');
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/orders', [OrderController::class, 'index']);
});
