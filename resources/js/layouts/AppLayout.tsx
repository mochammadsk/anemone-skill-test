import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { logout } from '@/api/auth';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';

type AppLayoutProps = {
    title: string;
    user?: {
        name: string;
        role: 'Head Office' | 'Outlet';
    } | null;
    onLogout?: () => void;
    children: React.ReactNode;
};

export default function AppLayout({ title, user, onLogout, children }: AppLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
        } catch (error) {
            console.error(error);
        } finally {
            navigate('/login', { replace: true });
        }
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar user={user} open={sidebarOpen} onClose={() => setSidebarOpen(false)} onLogout={handleLogout} />

            <div className="lg:pl-60">
                <Header title={title} user={user} onLogout={onLogout} sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen((v) => !v)} />

                <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
            </div>
        </div>
    );
}
