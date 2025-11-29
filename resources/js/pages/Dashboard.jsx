import AdminLayout from '@/Layouts/AdminLayout';

export default function Dashboard() {
    return (
        <AdminLayout>
            <h1 className="text-2xl font-bold mb-4">You're logged in!</h1>

            <div className="bg-white p-10 rounded-xl w-[500px] mx-auto text-center shadow">
                <h2 className="text-xl font-bold mb-6">Dashboard</h2>

                <div className="flex justify-center gap-6">
                    <a
                        href="/task-logger"
                        className="px-6 py-3 bg-black text-white rounded-full font-semibold"
                    >
                        Task Logger
                    </a>

                    <a
                        href="/todo"
                        className="px-6 py-3 bg-black text-white rounded-full font-semibold"
                    >
                        To Do List
                    </a>
                </div>
            </div>
        </AdminLayout>
    );
}
