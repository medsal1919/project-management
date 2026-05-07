<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    /** @use HasFactory<\Database\Factories\TaskFactory> */
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'status',
        'priority',
        'assigned_user_id',
        'due_date',
        'image_path',
        'created_by',
        'project_id',
        'updated_by',
    ];

    public function createdBy(){
        return $this->belongsTo(User::class , 'created_by');
    }

    public function updatedBy(){
        return $this->belongsTo(User::class , 'updated_by');
    }

    public function assignedUser(){
        return $this->belongsTo(User::class , 'assigned_user_id');
    }

    public function project(){
        return $this->belongsTo(Project::class);
    }
}
