<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;




Route::redirect('/' , '/dashboard')->name('home');
Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/tasks/mytasks', [TaskController::class, 'myTasks'])->name('tasks.myTasks');
    Route::get('/notifications', [NotificationController::class, 'index'])->name('notifications.index');

    
    Route::middleware('can:admin')->group(function () {
        Route::resource('projects', ProjectController::class)->except(['index', 'show']);
        Route::resource('tasks', TaskController::class)->except(['index', 'show', 'edit', 'update']); 
        Route::resource('users', UserController::class);
    });

    
    Route::get('/tasks/{task}/edit', [TaskController::class, 'edit'])->name('tasks.edit');
    Route::put('/tasks/{task}', [TaskController::class, 'update'])->name('tasks.update');
    Route::patch('/tasks/{task}', [TaskController::class, 'update']);

    
    Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
    Route::get('/projects/{project}', [ProjectController::class, 'show'])->name('projects.show');
    Route::get('/tasks', [TaskController::class, 'index'])->name('tasks.index');
    Route::get('/tasks/{task}', [TaskController::class, 'show'])->name('tasks.show');
});


require __DIR__.'/settings.php';
require __DIR__.'/auth.php';







