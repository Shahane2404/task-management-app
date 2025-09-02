<?php
require __DIR__.'/auth.php';

use App\Http\Controllers\StatusController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->group(function () {
    // Authenticated user
    Route::get('/user', function (Request $request) {
        return response()->json($request->user());
    });
    // Tasks
    Route::get('tasks/search', [TaskController::class, 'search']);
    Route::apiResource('tasks', TaskController::class);
    // Statuses
    Route::get('/statuses', [StatusController::class, 'index']);

    // Users
    Route::get('users', [UserController::class, 'index']);
    Route::patch('users/{user}/toggle', [UserController::class, 'toggleAvailability']);
});
