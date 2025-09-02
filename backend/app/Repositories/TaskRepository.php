<?php

namespace App\Repositories;

use App\Models\Task;
use App\Repositories\Contracts\TaskRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

/**
 * Eloquent implementation of TaskRepositoryInterface.
 */
class TaskRepository implements TaskRepositoryInterface
{
    public function all(): Collection
    {
        return Task::with(['user', 'status'])->get();
    }

    public function create(array $data): Task
    {
        $task = Task::create($data);
        return $task->load(['user', 'status']);
    }

    public function update(Task $task, array $data): Task
    {
        $task->update($data);
        return $task->load(['user', 'status']);
    }

    public function delete(Task $task): ?bool
    {
        return $task->delete();
    }

    public function search(?string $query): Collection
    {
        return Task::query()
            ->when($query, function ($q) use ($query) {
                $q->where('title', 'like', "%{$query}%")
                    ->orWhereFullText('description', $query);
            })
            ->with(['user', 'status'])
            ->get();
    }
}
