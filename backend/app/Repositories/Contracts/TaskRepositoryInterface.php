<?php

namespace App\Repositories\Contracts;

use App\Models\Task;
use Illuminate\Database\Eloquent\Collection;

/**
 * Contract for Task repository.
 */
interface TaskRepositoryInterface
{
    /**
     * Get all tasks with relations.
     *
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function all(): Collection;

    /**
     * Create a new task.
     *
     * @param  array  $data
     * @return \App\Models\Task
     */
    public function create(array $data): Task;

    /**
     * Update an existing task.
     *
     * @param  \App\Models\Task  $task
     * @param  array  $data
     * @return \App\Models\Task
     */
    public function update(Task $task, array $data): Task;

    /**
     * Delete a task.
     *
     * @param  \App\Models\Task  $task
     * @return bool|null
     */
    public function delete(Task $task): ?bool;

    /**
     * Search tasks by title or description.
     *
     * @param  string|null  $query
     * @return \Illuminate\Database\Eloquent\Collection
     */
    public function search(?string $query): Collection;
}
