<?php

namespace App\Http\Controllers;

use App\Http\Resources\TaskResource;
use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        $totalPendingTasks    = Task::where('status', 'pending')->count();      
        $totalInProgressTasks = Task::where('status', 'in_progress')->count();  
        $totalCompletedTasks  = Task::where('status', 'completed')->count();    

        $myPendingTasks    = Task::where('status', 'pending')
                                ->where('assigned_user_id', $user->id)->count();     
        $myInProgressTasks = Task::where('status', 'in_progress')
                                ->where('assigned_user_id', $user->id)->count();     
        $myCompletedTasks  = Task::where('status', 'completed')
                                ->where('assigned_user_id', $user->id)->count();     

        $myActiveTasks = TaskResource::collection(
                Task::whereIn('status', ['in_progress', 'pending'])
                    ->where('assigned_user_id', $user->id)
                    ->limit(10)
                    ->get());  
        
        $isAdmin = Auth::user()->is_admin;

        return Inertia::render('Dashboard', compact(
            'totalPendingTasks',
            'totalInProgressTasks',
            'totalCompletedTasks',
            'myPendingTasks',
            'myInProgressTasks',
            'myCompletedTasks',
            'myActiveTasks',
            'isAdmin',
        ));
    }
}
