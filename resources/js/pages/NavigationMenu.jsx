import { Link } from '@inertiajs/react';

export default function NavigationMenu({ role }) {
    return (
        <nav className="bg-pink-500 text-white w-64 min-h-screen p-6">
            <h2 className="text-2xl font-bold mb-6">Menu</h2>
            
            <ul className="flex flex-col gap-4">
                <li>
                    <Link href={route('dashboard')} className="hover:text-pink-200">
                        Dashboard
                    </Link>
                </li>

                <li>
                    <Link href={route('task-logger')} className="hover:text-pink-200">
                        Task Logger
                    </Link>
                </li>

                <li>
                    <Link href={route('todo-list')} className="hover:text-pink-200">
                        To Do List
                    </Link>
                </li>

                {/* Admin-only links */}
                {role === 'admin' && (
                    <li>
                        <Link href={route('admin-panel')} className="hover:text-pink-200">
                            Admin Panel
                        </Link>
                    </li>
                )}

                <li>
                    <Link href={route('back')} className="hover:text-pink-200">
                        Back
                    </Link>
                </li>
            </ul>
        </nav>
    );
}
