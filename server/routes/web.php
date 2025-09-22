<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RestaurantController;
use App\Http\Controllers\OrderController;
Route::get('/', function () {
    return view('welcome');
});

Route::get('/test', function () {
    return "test";
});

Route::get('/getrestaurants',[RestaurantController::class , 'index']);
Route::get('/top-restaurants', [RestaurantController::class, 'topRestaurants']);
Route::get('/gettop3restaurants', [RestaurantController::class, 'Gettop3restaurants']);
Route::get('/getamountrange', [RestaurantController::class, 'Getamountrange']);
Route::get('/getrestaurantsbyhour', [RestaurantController::class, 'Getrestaurantsbyhour']);