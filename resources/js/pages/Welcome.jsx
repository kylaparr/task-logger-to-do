import { Head, Link } from '@inertiajs/react';
//import "../css/welcome.css";
import "../../css/welcome.css";





export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome" />
            <div className="min-h-screen flex flex-col items-center justify-center bg-pink-100 text-black">
                <h1 className="text-4xl font-bold mb-8">Welcome</h1>

                <div className="flex gap-6">
                    {!auth.user && (
                        <>
                            <Link
                                href={route('register')}
                                className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition"
                            >
                                Register
                            </Link>

                            <Link
                                href={route('login')}
                                className="px-6 py-3 bg-white text-pink-500 border border-pink-500 rounded-lg hover:bg-pink-50 transition"
                            >
                                Login
                            </Link>
                        </>
                    )}

                    {auth.user && (
                        <Link
                            href={route('dashboard')}
                            className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition"
                        >
                            Go to Dashboard
                        </Link>
                    )}
                </div>
            </div>
        </>
    );
}
