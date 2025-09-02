<?php
namespace App\Events;

use App\Models\Task;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class TaskAssigned implements ShouldBroadcast
{
    use Dispatchable, SerializesModels;

    public $task;
    public $assignedUserId;

    public function __construct(Task $task)
    {
        $this->task = $task;
        $this->assignedUserId = $task->assigned_user_id;
    }

    public function broadcastOn()
    {
        return new PrivateChannel('user.' . $this->assignedUserId);
    }

    public function broadcastWith()
    {
        return [
            'id' => $this->task->id,
            'title' => $this->task->title,
            'description' => $this->task->description,
        ];
    }
}
