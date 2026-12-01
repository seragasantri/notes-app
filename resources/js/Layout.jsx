import { Link, usePage } from '@inertiajs/react';

export default function Layout({ children }) {
    const { appName, status } = usePage().props;

    return (
        <div className="mx-auto max-w-3xl px-4 py-10">
            <header className="mb-8 flex items-center justify-between">
                <Link href="/notes" className="text-2xl font-bold text-red-600">
                    {appName}
                </Link>
                <span className="text-xs text-slate-400">Laravel for Rust + Inertia + React</span>
            </header>

            {status && (
                <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                    {status}
                </div>
            )}

            {children}
        </div>
    );
}
