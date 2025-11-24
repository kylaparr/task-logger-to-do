import { usePage } from '@inertiajs/react';

export default function UserDashboard() {
    const { auth } = usePage().props;

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold">User Dashboard</h1>

            <div className="mt-4 p-4 bg-gray-100 rounded">
                <p><strong>Name:</strong> {auth.user.name}</p>
                <p><strong>Email:</strong> {auth.user.email}</p>
                <p><strong>Role:</strong> {auth.user.role}</p>
            </div>
        </div>
    );
}
