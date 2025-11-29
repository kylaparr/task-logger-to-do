import { useState } from "react";
import { router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Todo({ tasks }) {

    const [openTask, setOpenTask] = useState(null);

    const [form, setForm] = useState({
        title: "",
        description: "",
        priority: false,
    });

    const addTask = (e) => {
        e.preventDefault();
        if (!form.title.trim()) return;

        router.post("/tasks", form, {
            onSuccess: () =>
                setForm({
                    title: "",
                    description: "",
                    priority: false,
                }),
        });
    };

    return (
        <AuthenticatedLayout>
            <div className="min-h-screen p-6 bg-pink-100">
                <h1 className="text-3xl font-bold mb-8">To-Do List</h1>

                {/* Main two-column layout */}
                <div className="flex gap-8">

                    {/* LEFT — Add Task */}
                    <div className="w-1/2 bg-white p-6 rounded-xl shadow">
                        <h2 className="text-xl font-bold mb-4">Add a To-Do</h2>

                        <form onSubmit={addTask}>

                            <label className="font-semibold">Title</label>
                            <input
                                type="text"
                                value={form.title}
                                onChange={(e) =>
                                    setForm({ ...form, title: e.target.value })
                                }
                                className="border p-2 rounded w-full mb-4"
                            />

                            <label className="font-semibold">Description</label>
                            <textarea
                                value={form.description}
                                onChange={(e) =>
                                    setForm({ ...form, description: e.target.value })
                                }
                                className="border p-2 rounded w-full h-32 resize-y mb-4"
                            />

                            {/* Priority star */}
                            <label className="flex items-center gap-2 mb-4 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.priority}
                                    onChange={(e) =>
                                        setForm({ ...form, priority: e.target.checked })
                                    }
                                />
                                ⭐ Mark as Priority
                            </label>

                            <button
                                type="submit"
                                className="bg-pink-500 text-white px-6 py-2 rounded hover:bg-pink-600"
                            >
                                Add Task
                            </button>

                        </form>
                    </div>

                    {/* RIGHT — Task List */}
                    <div className="w-1/2 bg-white p-6 rounded-xl shadow">
                        <h2 className="text-xl font-bold mb-4">Your Tasks</h2>

                        {tasks.length === 0 ? (
                            <p className="text-gray-500">No tasks yet.</p>
                        ) : (
                            tasks.map((task) => (
                                <div
                                    key={task.id}
                                    className="border rounded-lg mb-3 overflow-hidden"
                                >
                                    {/* Title button */}
                                    <button
                                        onClick={() =>
                                            setOpenTask(openTask === task.id ? null : task.id)
                                        }
                                        className="w-full flex justify-between text-left p-3 font-medium bg-gray-50 hover:bg-gray-100"
                                    >
                                        <span>{task.title}</span>

                                        {/* tiny priority star */}
                                        {task.priority && <span className="text-yellow-500">⭐</span>}
                                    </button>

                                    {/* Dropdown content */}
                                    {openTask === task.id && (
                                        <div className="p-4 border-t bg-gray-50">

                                            <p className="mb-2">
                                                <strong>Description:</strong>{" "}
                                                {task.description || "No description provided."}
                                            </p>

                                            <p className="mb-3">
                                                <strong>Priority:</strong>{" "}
                                                {task.priority ? "⭐ High" : "Normal"}
                                            </p>

                                            {/* Mark as Done */}
                                            <button
                                                onClick={() =>
                                                    router.put(`/tasks/${task.id}/complete`)
                                                }
                                                className="bg-green-400 text-white px-4 py-2 rounded hover:bg-green-500"
                                            >
                                                Mark as Done
                                            </button>

                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}
