import { Link } from '@inertiajs/react';

export default function Welcome({ canLogin, canRegister }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-4">
            <h1>Welcome to your Dashboard</h1>
            <div className="flex gap-4">
                {canLogin && (
                    <Link
                        href="/login"
                        className="px-4 py-2 bg-red-500 text-white rounded"
                    >
                        Log in
                    </Link>
                )}
                {canRegister && (
                    <Link
                        href="/register"
                        className="px-4 py-2 bg-gray-500 text-white rounded"
                    >
                        Register
                    </Link>
                )}
            </div>
        </div>
    );
}
