import React from 'react';

export default function AuthLayout({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen items-center bg-gray-50 px-4 py-10">
            <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-6 shadow">
                <h1 className="text-center text-2xl font-bold text-gray-900">{title}</h1>
                {subtitle && <p className="mt-1 text-center text-sm text-gray-600">{subtitle}</p>}

                <div className="mt-6">{children}</div>
            </div>
        </div>
    );
}
