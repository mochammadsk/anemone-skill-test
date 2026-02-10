import { BookText, LayoutDashboard, LogOut, Package, ShoppingCart } from 'lucide-react';
import { NavLink } from 'react-router-dom';

type SidebarProps = {
    user?: {
        role: 'Head Office' | 'Outlet';
    } | null;
    open?: boolean;
    onClose?: () => void;
    onLogout?: () => void;
};

type MenuItem = {
    label: string;
    to: string;
    icon: React.ReactNode;
};

export default function Sidebar({ user, open = false, onClose, onLogout }: SidebarProps) {
    const role = user?.role;

    const menu: MenuItem[] =
        role === 'Head Office'
            ? [
                  { label: 'Dashboard', to: '/head-office/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
                  { label: 'Products', to: '/head-office/products', icon: <Package className="h-4 w-4" /> },
                  { label: 'Orders', to: '/head-office/orders', icon: <ShoppingCart className="h-4 w-4" /> },
              ]
            : [
                  { label: 'Products', to: '/outlet/products', icon: <Package className="h-4 w-4" /> },
                  { label: 'My Orders', to: '/outlet/orders', icon: <ShoppingCart className="h-4 w-4" /> },
              ];

    return (
        <div>
            {/* Overlay mobile */}
            {open && <button type="button" onClick={onClose} className="fixed inset-0 z-40 bg-black/40 lg:hidden" />}

            <aside
                className={[
                    'fixed top-0 left-0 z-50 h-full w-60 border-r border-gray-200 bg-white',
                    'transition-transform duration-200',
                    open ? 'translate-x-0' : '-translate-x-full',
                    'lg:translate-x-0',
                ].join(' ')}
            >
                {/* Sidebar wrapper */}
                <div className="flex h-full flex-col">
                    {/* Logo */}
                    <div className="flex h-16 items-center gap-2 border-b border-gray-200 px-5">
                        <BookText className="h-6 w-6" />
                        <p className="text-md font-bold text-gray-900">ANEMONE</p>
                    </div>

                    {/* Menu (scrollable) */}
                    <nav className="flex-1 space-y-1 overflow-y-auto p-3">
                        {menu.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                onClick={() => onClose?.()}
                                className={({ isActive }) =>
                                    [
                                        'flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition',
                                        isActive ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100',
                                    ].join(' ')
                                }
                            >
                                {item.icon}
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Logout bottom */}
                    <div className="border-t border-gray-200 p-3">
                        <button
                            type="button"
                            onClick={() => {
                                onClose?.();
                                onLogout?.();
                            }}
                            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                        >
                            <LogOut className="h-4 w-4" />
                            Logout
                        </button>
                    </div>
                </div>
            </aside>
        </div>
    );
}
