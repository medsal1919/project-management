<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class NotificationController extends Controller
{
    public function index()
    {
        $notifications = Auth::user()
            ->notifications()
            ->latest()
            ->get();

        Auth::user()->unreadNotifications()->update(['read_at' => now()]);

        return Inertia::render('Notification/Index', [
            'notifications' => $notifications,
        ]);
    }
}