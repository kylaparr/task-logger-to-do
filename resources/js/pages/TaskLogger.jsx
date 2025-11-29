import { useState } from "react";
import { router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function TaskLogger({ tasks }) {
    const [form, setForm] = useState({
        title: "",
        description: "",
        status: "To Do",
    });

    const [openTask, setOpenTask] = useState(null);

    // Track status of tasks in right panel
    const [taskStatuses, setTaskStatuses] = useState(
        tasks.reduce((acc, task) => {
            acc[task.id] = task.status;
            return acc;
        }, {})
    );

    const statusOptions = ["To Do", "In Progress", "In Review", "Done", "Closed"]; // task logger

    // 🌸 Pastel colors for statuses
    const statusColors = {
        "To Do": "bg-[#E8E8E8]",
        "In Progress": "bg-[#FFD8B5]",
        "In Review": "bg-[#E7D6FF]",
        "Done": "bg-[#D9F6D4]",
        "Closed": "bg-[#FFD6E5]",
    };

    const addTask = (e) => {
        e.preventDefault();
        if (!form.title.trim()) return;

        router.post("/tasks", form, {
            onSuccess: () =>
                setForm({
                    title: "",
                    description: "",
                    status: "To Do",
                }),
        });
    };

    return (
        <AuthenticatedLayout>
            <div className="min-h-screen p-6 bg-pink-100">
                <h1 className="text-3xl font-bold mb-8">Task Logger</h1>

                {/* MAIN FLEX LAYOUT */}
                <div className="flex gap-8">

                    {/* LEFT — ADD NEW TASK */}
                    <div className="w-1/2 bg-white p-6 rounded-xl shadow">
                        <h2 className="text-xl font-bold mb-4">Add New Task Logger</h2>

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

                            <label className="font-semibold block">Status</label>
                            <select
                                value={form.status}
                                onChange={(e) =>
                                    setForm({ ...form, status: e.target.value })
                                }
                                className="border p-2 rounded w-full mb-6"
                            >
                                {statusOptions.map((s) => (
                                    <option key={s} value={s}>
                                        {s}
                                    </option>
                                ))}
                            </select>

                            <button
                                type="submit"
                                className="bg-pink-500 text-white px-6 py-2 rounded hover:bg-pink-600"
                            >
                                Add Task
                            </button>
                        </form>
                    </div>

                    {/* RIGHT — TASK LIST */}
                    <div className="w-1/2 bg-white p-6 rounded-xl shadow">
                        <h2 className="text-xl font-bold mb-4">Your Task Logger</h2>

                        {tasks.length === 0 ? (
                            <p className="text-gray-500">No tasks yet.</p>
                        ) : (
                            tasks.map((task) => (
                                <div
                                    key={task.id}
                                    className="border rounded-lg mb-3 overflow-hidden"
                                >
                                    {/* Task Title Button */}
                                    <button
                                        onClick={() =>
                                            setOpenTask(openTask === task.id ? null : task.id)
                                        }
                                        className="w-full text-left p-3 font-medium bg-gray-50 hover:bg-gray-100"
                                    >
                                        {task.title}
                                    </button>

                                    {/* DROPDOWN PANEL */}
                                    {openTask === task.id && (
                                        <div className="p-4 border-t bg-gray-50">
                                            <p className="mb-3">
                                                <strong>Description:</strong>{" "}
                                                {task.description || "No description"}
                                            </p>

                                            <label className="font-semibold block mb-2">
                                                Status:
                                            </label>

                                            {/* Editable status dropdown */}
                                            <select
                                                value={taskStatuses[task.id]}
                                                onChange={(e) => {
                                                    const newStatus = e.target.value;
                                                    setTaskStatuses({
                                                        ...taskStatuses,
                                                        [task.id]: newStatus,
                                                    });

                                                    router.put(`/tasks/${task.id}`, {
                                                        status: newStatus,
                                                    });
                                                }}
                                                className={`border p-2 rounded w-full mb-4 ${statusColors[taskStatuses[task.id]]}`}
                                            >
                                                {statusOptions.map((s) => (
                                                    <option key={s} value={s}>
                                                        {s}
                                                    </option>
                                                ))}
                                            </select>

                                            {/* 🌸 DELETE BUTTON (ONLY ADDITION) */}
                                            <button
                                                onClick={() => {
                                                    if (confirm("Are you sure you want to delete this task?")) {
                                                        router.delete(`/tasks/${task.id}`);
                                                    }
                                                }}
                                                className="mt-2 bg-red-300 text-red-800 px-4 py-2 rounded-lg w-full hover:bg-red-400 transition"
                                            >
                                                Delete Task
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
