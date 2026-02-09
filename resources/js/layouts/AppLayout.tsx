import type { User } from '@/api/auth';
import { LogOut, User as UserIcon } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

type Props = {
    title: string;
    user?: User | null;
    onLogout?: () => void;
    children: React.ReactNode;
};

export default function AppLayout({ title, user, onLogout, children }: Props) {
    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (!menuRef.current) return;
            if (!menuRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="border-b border-gray-200 bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                    <div>
                        <h1 className="text-lg font-bold text-gray-900">{title}</h1>
                        <p className="text-sm text-gray-500">Sistem Pembelian Produk Outlet</p>
                    </div>

                    <div className="relative" ref={menuRef}>
                        <div className="flex items-center gap-2">
                            <div className="hidden text-right sm:block">
                                <p className="text-sm font-semibold text-gray-900">{user?.name || '-'}</p>
                                <p className="text-xs text-gray-500">{user?.role ? user.role.toUpperCase() : ''}</p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setOpen((v) => !v)}
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50"
                            >
                                <UserIcon className="h-5 w-5" />
                            </button>
                        </div>

                        {open && (
                            <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
                                <div className="p-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setOpen(false);
                                            onLogout?.();
                                        }}
                                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-700 hover:bg-red-50"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Logout
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
        </div>
    );
}
