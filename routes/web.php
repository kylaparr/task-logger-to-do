<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

// ------------------------
// Landing Page (first page guests see)
// ------------------------
Route::get('/', function () {
    if (Auth::check()) {
        return redirect()->route('dashboard'); // redirect logged-in users
    }
    return Inertia::render('Landing'); // Landing.jsx
});

// ------------------------
// Welcome Page (Breeze style)
// ------------------------
Route::get('/welcome', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// ------------------------
// Dashboard (protected)
// ------------------------
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

// ------------------------
// Profile routes
// ------------------------
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// ------------------------
// Breeze Auth routes
// ------------------------
require __DIR__.'/auth.php';

// temporary route for testing logout
Route::get('/test-logout', function() {
    Auth::logout();
    return redirect('/');
});
