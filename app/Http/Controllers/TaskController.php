<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Task;

class TaskController extends Controller
{
    // GET /task-logger or /todo
    public function index()
    {
        $tasks = Task::where('user_id', auth()->id())->get();

        $routeName = request()->route()->getName();

        if ($routeName === 'tasklogger') {
            return inertia('TaskLogger', ['tasks' => $tasks]);
        }

        if ($routeName === 'todo') {
            return inertia('Todo', ['tasks' => $tasks]);
        }

        abort(404);
    }

    // POST /tasks → add a new task
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'nullable|in:To Do,In Progress,In Review,Done,Closed',
            'priority' => 'nullable|in:Low,Normal,High,Urgent',
            'parent_data_id' => 'nullable|exists:parent_data,id'
        ]);

        $status = $request->status ?? 'To Do';
        $priority = $request->priority ? ucfirst(strtolower($request->priority)) : 'Normal';

        // Normal users cannot assign parent data
        if (!auth()->user()->isAdmin ?? false) {
            $request->merge(['parent_data_id' => null]);
        }

        Task::create([
            'user_id' => auth()->id(),
            'parent_data_id' => $request->parent_data_id ?? null,
            'title' => $request->title,
            'description' => $request->description,
            'status' => $status,
            'priority' => $priority,
        ]);

        return redirect()->back();
    }

    // ⭐ UPDATE TASK STATUS
    public function update(Request $request, Task $task)
    {
        // Ensure user owns this task
        if ($task->user_id !== auth()->id()) {
            abort(403);
        }

        $request->validate([
            'status' => 'required|in:To Do,In Progress,In Review,Done,Closed',
        ]);

        $task->status = $request->status;
        $task->save();

        return response()->json(['message' => 'Status updated']);
    }

    // ⭐ DELETE TASK
    public function destroy(Task $task)
    {
        if ($task->user_id !== auth()->id()) {
            abort(403);
        }

        $task->delete();

        return redirect()->back();
    }
}
