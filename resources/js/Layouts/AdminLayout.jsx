import { Link, usePage } from '@inertiajs/react';

export default function AdminLayout({ children }) {
    const { url } = usePage(); // detects current page path

    const navLink = (href, label) => (
        <Link
            href={href}
            className={`block px-4 py-2 rounded-md mb-2 ${
                url === href
                    ? 'bg-gray-200 text-black'
                    : 'text-gray-700 hover:bg-gray-100'
            }`}
        >
            {label}
        </Link>
    );

    return (
        <div className="flex h-screen">
            {/* Sidebar */}
            <aside className="w-56 bg-white border-r p-4">
                <h2 className="font-bold mb-4">Admin</h2>

                {navLink('/dashboard', 'Dashboard')}
                {navLink('/task-logger', 'Task Logger')}
                {navLink('/todo', 'To do List')}
            </aside>

            {/* Main Content */}
            <main className="flex-1 bg-pink-200 p-8">
                {children}
            </main>
        </div>
    );
}
