<?php

namespace App\Notifications;

use App\Models\Task;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class TaskAssigned extends Notification
{
    use Queueable;

    public function __construct(public Task $task) {}

    public function via($notifiable): array
    {
        return ['database'];
    }

    public function toDatabase($notifiable): array
    {
        return [
            'task_id'    => $this->task->id,
            'task_name'  => $this->task->name,
            'project'    => $this->task->project->name,
            'message'    => 'You have been assigned a new task',
            'project_id' => $this->task->project_id
        ];
    }
}