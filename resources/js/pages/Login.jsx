import { Head, Link, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, errors } = useForm({
        email: '',
        password: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post(route('login')); // Laravel route
    }

    return (
        <>
            <Head title="Login" />
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black">
                <div className="bg-white dark:bg-zinc-900 p-8 rounded shadow-md w-full max-w-md">
                    <h1 className="text-2xl font-bold mb-6 text-center text-black dark:text-white">
                        Login
                    </h1>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-black dark:text-white">
                                Email
                            </label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="mt-1 block w-full rounded border-gray-300 dark:border-gray-700 dark:bg-black dark:text-white"
                                required
                            />
                            {errors.email && (
                                <div className="text-red-500 text-sm mt-1">{errors.email}</div>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-black dark:text-white">
                                Password
                            </label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="mt-1 block w-full rounded border-gray-300 dark:border-gray-700 dark:bg-black dark:text-white"
                                required
                            />
                            {errors.password && (
                                <div className="text-red-500 text-sm mt-1">{errors.password}</div>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#FF2D20] text-white py-2 rounded hover:bg-red-600 transition"
                        >
                            Login
                        </button>
                    </form>

                    <p className="mt-4 text-center text-sm text-black dark:text-white/70">
                        Don't have an account?{' '}
                        <Link
                            href={route('register')}
                            className="text-[#FF2D20] hover:underline"
                        >
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </>
    );
}
