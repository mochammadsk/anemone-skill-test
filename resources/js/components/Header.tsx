import { Menu, User as UserIcon, X } from 'lucide-react';
import { useEffect, useState } from 'react';

type HeaderProps = {
    title?: string;
    user?: {
        name: string;
        role: 'Head Office' | 'Outlet';
    } | null;
    onToggleSidebar?: () => void;
    sidebarOpen?: boolean;
};

export default function Header({ user, onToggleSidebar, sidebarOpen }: HeaderProps) {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const t = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(t);
    }, []);

    const dateText = now.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const timeText = now.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    });

    return (
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
                <div className="flex items-center gap-3">
                    {/* Mobile sidebar toggle */}
                    <button
                        type="button"
                        onClick={onToggleSidebar}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 lg:hidden"
                    >
                        {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm">
                        <UserIcon className="h-5 w-5" />
                    </div>

                    <div className="block leading-tight">
                        <p className="text-sm font-semibold text-gray-900">{user?.name || '-'}</p>
                        <p className="text-xs text-gray-500">{user?.role ? user.role : ''}</p>
                    </div>
                </div>

                <div className="hidden items-center gap-3 sm:flex">
                    <div className="text-right leading-tight">
                        <p className="text-sm font-medium text-gray-900">{dateText}</p>
                        <p className="text-xs text-gray-500">{timeText}</p>
                    </div>
                </div>
            </div>
        </header>
    );
}
