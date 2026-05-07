<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Http\Resources\TaskResource;
use App\Http\Resources\UserResource;
use App\Models\Task;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $query = User::query();

        $allowedSortFields = ['id', 'name', 'created_at', 'email'];

        $sortField = request('sort_field', 'created_at');
        $sortDirection = request('sort_direction', 'desc');

        if (!in_array($sortField, $allowedSortFields)) {
            $sortField = 'created_at';
        }

        if (!in_array($sortDirection, ['asc', 'desc'])) {
            $sortDirection = 'desc';
        }

        if (request('name')) {
            $query->where('name', 'like', '%' . request('name') . '%');
        }

        if (request('email')) {
            $query->where('email', 'like', '%' . request('email') . '%');
        }


        $users = $query
            ->orderBy($sortField, $sortDirection)
            ->paginate(10)
            ->withQueryString();
                    
                    

        return Inertia::render('User/Index', [
            'users' => UserResource::collection($users),
            'queryParams' => request()->query() ?: null
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('User/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreUserRequest $request)
    {


        $data = $request->validated();

        $data['password'] = bcrypt($data['password']);

        User::create($data);

        return redirect()->route('users.index')
            ->with('success', 'User created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(User $user)
    {
        $totalTasks     = Task::where('assigned_user_id', $user->id)->count();
        $pendingTasks   = Task::where('assigned_user_id', $user->id)->where('status', 'pending')->count();
        $inProgressTasks = Task::where('assigned_user_id', $user->id)->where('status', 'in_progress')->count();
        $completedTasks = Task::where('assigned_user_id', $user->id)->where('status', 'completed')->count();

        $latestTasks = Task::where('assigned_user_id', $user->id)
            ->latest()
            ->limit(5)
            ->get();

        return Inertia::render('User/Show', [
            'user'            => $user->only(['id', 'name', 'email', 'is_admin', 'created_at']),
            'totalTasks'      => $totalTasks,
            'pendingTasks'    => $pendingTasks,
            'inProgressTasks' => $inProgressTasks,
            'completedTasks'  => $completedTasks,
            'latestTasks'     => TaskResource::collection($latestTasks),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(User $user)
    {
         return Inertia::render('User/Edit', [
            'user' => $user->only(['id', 'name', 'email', 'is_admin'])
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateUserRequest $request, User $user)
    {

        $data = $request->validated();


        $data['updated_by'] = Auth::id();

        if($request->filled('password')){
            $data['password'] = bcrypt($request->password);
        }else{
            unset($data['password']);
        }

        $user->update($data);

        return redirect()->route('users.index')
            ->with('success', 'User updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {


        $user->delete();
        return redirect()->route('users.index')
            ->with('success', 'User deleted successfully.');
    }
}
