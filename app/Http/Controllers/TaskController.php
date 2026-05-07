<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProjectResource;
use App\Http\Resources\TaskResource;
use App\Http\Resources\UserResource;
use App\Models\Project;
use App\Models\Task;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Models\User;
use App\Notifications\TaskAssigned;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $query = Task::query();

        $allowedSortFields = ['id', 'name', 'created_at', 'due_date'];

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

        if (request('status')) {
            $query->where('status', request('status'));
            
        }

        if (request('task_id')) {
            $query->where('task_id', request('task_id'));
        }

        if (request('priority')) {
            $query->where('priority', request('priority'));
        }

        $tasks = $query
            ->with('project') 
            ->orderBy($sortField, $sortDirection)
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Task/Index', [
            'tasks' => TaskResource::collection($tasks),
            'queryParams' => request()->query() ?: null
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $projects = Project::all();
        $users = User::all();

        return Inertia::render('Task/Create' , [
            'projects'=>ProjectResource::collection($projects),
            'users'=>UserResource::collection($users)
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTaskRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image_path'] = $request->file('image')
                ->store('tasks', 'public');
        }

        $data['created_by'] = Auth::id();
        $data['updated_by'] = Auth::id();

        unset($data['image']);

        $task = Task::create($data);

        $assignedUser = User::find($data['assigned_user_id']);
        if ($assignedUser && $assignedUser->id !== Auth::id()) {
            $assignedUser->notify(new TaskAssigned($task));
        }

        $project = Project::find($data['project_id']);

        if ($project->status === 'completed' && $data['status'] !== 'completed') {
            $project->update(['status' => 'in_progress']);
        }

        return redirect()->route('tasks.index')
            ->with('success', 'Task created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Task $task)
    {

        return Inertia::render('Task/Show', [
           'task'=>(new TaskResource($task))
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Task $task)
    {
        if (!Auth::user()->is_admin && $task->assigned_user_id !== Auth::id()) {
            abort(403);
        }

        $projects = Project::select('id', 'name')->get();
        $users = User::select('id', 'name')->get();

        return Inertia::render('Task/Edit' , [
             'task'     => new TaskResource($task),
             'projects' => $projects,
             'users'    => $users,
             'previousUrl' => url()->previous(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTaskRequest $request, Task $task)
    {
        $data = $request->validated();
        
        if (!Auth::user()->is_admin && $task->assigned_user_id !== Auth::id()) {
            abort(403);
        }

        if ($request->hasFile('image')) {
            if ($task->image_path) {
                Storage::disk('public')->delete($task->image_path);
            }

            $data['image_path'] = $request->file('image')
                ->store('tasks', 'public');
        }

        $data['updated_by'] = Auth::id();

        unset($data['image']);

        $task->update($data);

        $project = $task->project;

        $allCompleted = $project->tasks()
            ->where('status', '!=', 'completed')
            ->doesntExist();

        if ($allCompleted) {
            $project->update(['status' => 'completed']);
        } else {
            if ($project->status === 'completed') {
                $project->update(['status' => 'in_progress']);
            }
        }

        return redirect($request->input('previous_url', url()->previous()))
           ->with('success', 'Task updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Task $task)
    {


        if ($task->image_path && Storage::disk('public')->exists($task->image_path)) {
            Storage::disk('public')->delete($task->image_path);
        }
        $task->delete();
        return redirect()->back()
           ->with('success', 'Task deleted successfully.');
    }

    public function myTasks()
{
    $user = Auth::user();
    $query = Task::where('assigned_user_id', $user->id);

    $allowedSortFields = ['id', 'name', 'created_at', 'due_date'];
    $sortField = request('sort_field');
    $sortDirection = request('sort_direction', 'desc');

    if (request('name')) {
        $query->where('name', 'like', '%' . request('name') . '%');
    }

    if (request('status')) {
        $query->where('status', request('status'));
    }

    if (request('priority')) {
        $query->where('priority', request('priority'));
    }

    
    if ($sortField && in_array($sortField, $allowedSortFields)) {
        $query->orderBy($sortField, $sortDirection);
    } else {
        $query->orderByRaw("FIELD(priority, 'high', 'medium', 'low')")
              ->orderBy('created_at', 'desc');
    }

    $tasks = $query->paginate(6)->withQueryString();

    return Inertia::render('Task/MyTasks', [
        'tasks'       => TaskResource::collection($tasks),
        'queryParams' => request()->query() ?: null,
    ]);
    }

}
