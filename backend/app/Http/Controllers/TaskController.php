<?php

namespace App\Http\Controllers;

use App\Events\TaskAssigned;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Models\Task;
use App\Repositories\Contracts\TaskRepositoryInterface;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Class TaskController
 *
 * Handles task CRUD operations and search functionality.
 */
class TaskController extends Controller
{
    /**
     * Task repository instance.
     *
     * @var \App\Repositories\Contracts\TaskRepositoryInterface
     */
    protected TaskRepositoryInterface $tasks;

    /**
     * TaskController constructor.
     *
     * @param  \App\Repositories\Contracts\TaskRepositoryInterface  $tasks
     */
    public function __construct(TaskRepositoryInterface $tasks)
    {
        $this->tasks = $tasks;
    }

    /**
     * Display a listing of tasks.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function index(): JsonResponse
    {
        $tasks = $this->tasks->all();
        return response()->json($tasks);
    }

    /**
     * Store a newly created task in storage.
     *
     * @param  \App\Http\Requests\StoreTaskRequest  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(StoreTaskRequest $request): JsonResponse
    {
        $task = $this->tasks->create([
            ...$request->validated(),
            'created_by' => auth()->id(),
        ]);

        // Fire event to assigned user
        if ($task->assigned_user_id) {
            broadcast(new TaskAssigned($task))->toOthers();
        }

        return response()->json($task, 201);
    }

    /**
     * Update the specified task in storage.
     *
     * @param  \App\Http\Requests\UpdateTaskRequest  $request
     * @param  \App\Models\Task  $task
     * @return \Illuminate\Http\JsonResponse
     */
    public function update(UpdateTaskRequest $request, Task $task): JsonResponse
    {
        $updatedTask = $this->tasks->update($task, $request->validated());
        return response()->json($updatedTask);
    }

    /**
     * Remove the specified task from storage.
     *
     * @param  \App\Models\Task  $task
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy(Task $task): JsonResponse
    {
        $this->tasks->delete($task);
        return response()->json(null, 204);
    }

    /**
     * Search tasks by query.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function search(Request $request): JsonResponse
    {
        $tasks = $this->tasks->search($request->input('query'));
        return response()->json($tasks);
    }
}
