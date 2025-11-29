import { Link } from '@inertiajs/react';

export default function UserLayout({ children }) {
    return (
        <div className="min-h-screen flex">
            {/* Navigation Menu */}
            <nav className="w-64 bg-pink-300 text-white p-6 flex flex-col gap-4">
                <h2 className="text-xl font-bold mb-6">User Menu</h2>
                <Link href={route('dashboard')} className="hover:bg-pink-400 p-2 rounded">Dashboard</Link>
                <Link href={route('task-logger')} className="hover:bg-pink-400 p-2 rounded">Task Logger</Link>
                <Link href={route('todo-list')} className="hover:bg-pink-400 p-2 rounded">To Do List</Link>
                <Link href={route('logout')} className="mt-auto bg-white text-pink-500 p-2 rounded text-center hover:bg-gray-100">Logout</Link>
            </nav>

            {/* Main Content */}
            <main className="flex-1 p-10 bg-pink-50">
                {children}
            </main>
        </div>
    );
}
