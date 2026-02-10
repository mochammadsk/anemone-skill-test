import { router } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';
import { ToastContainer } from 'react-toastify';

import { logout, me, type User } from '@/api/auth';
import Loading from '@/components/Loading';
import AppLayout from '@/layouts/AppLayout';

export default function PageLayout({ title, children }: { title: string; children: (user: User) => React.ReactNode }) {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<User | null>(null);
    const [error, setError] = useState('');

    async function loadUser() {
        try {
            setLoading(true);
            setError('');

            const res = await me();
            setUser(res.data);
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Failed fetch user');
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadUser();
    }, []);

    function handleLogout() {
        logout();
        router.visit('/login');
    }

    return (
        <AppLayout title={title} user={user} onLogout={handleLogout}>
            {loading && (
                <div className="flec h-full w-full items-center">
                    <Loading />
                </div>
            )}

            <ToastContainer position="top-right" autoClose={2500} hideProgressBar={false} newestOnTop closeOnClick pauseOnHover draggable />

            {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

            {!loading && !error && user && children(user)}
        </AppLayout>
    );
}
