<?php

use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\TaskController;

// Landing / Welcome Page
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Profile routes
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// ⭐ All authenticated pages (dashboard + task logger + todo)
Route::middleware(['auth', 'verified'])->group(function () {

    // Dashboard
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    // Task Logger → uses controller and passes tasks
    Route::get('/task-logger', [TaskController::class, 'index'])->name('tasklogger');

    // To Do List → also uses the same tasks + controller
    Route::get('/todo', [TaskController::class, 'index'])->name('todo');
});

// Task creation (POST)
Route::middleware(['auth'])->group(function () {
    Route::post('/tasks', [TaskController::class, 'store'])->name('tasks.store');
});

// Task update (PUT)
Route::middleware(['auth'])->group(function () {
    Route::put('/tasks/{task}', [TaskController::class, 'update'])->name('tasks.update');
});

Route::delete('/tasks/{task}', [TaskController::class, 'destroy'])->name('tasks.destroy');

require __DIR__.'/auth.php';
