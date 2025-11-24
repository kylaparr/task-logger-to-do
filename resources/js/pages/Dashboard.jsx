// resources/js/Pages/Dashboard.jsx
import { Link } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-400 via-pink-300 to-pink-200 text-white p-10">
            <h1 className="text-5xl font-extrabold mb-6 drop-shadow-lg">
                Welcome to Your Dashboard
            </h1>
            <p className="text-lg mb-10 text-white/80">
                This is your starting point for all the tasks.
            </p>
            <div className="flex gap-4">
                <Link
                    href="/"
                    className="px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 transition"
                >
                    Go to Welcome
                </Link>
                <Link
                    href="#"
                    className="px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 transition"
                >
                    Start Task
                </Link>
            </div>
        </div>
    );
}
