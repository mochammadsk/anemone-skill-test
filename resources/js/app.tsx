import { Navigate, Route, Routes } from 'react-router-dom';

import HeadOfficeOrder from '@/pages/head-office/Order';
import Login from '@/pages/login';
import OutletOrder from '@/pages/outlet/Order';
import Product from '@/pages/outlet/Product';

import DashboardHo from '@/pages/head-office/Dashboard';
import '../css/app.css';

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            {/* Head Office */}
            <Route path="/head-office">
                <Route path="dashboard" element={<DashboardHo />} />
                <Route path="orders" element={<HeadOfficeOrder />} />
            </Route>

            {/* Outlet */}
            <Route path="/outlet">
                <Route path="products" element={<Product />} />
                <Route path="orders" element={<OutletOrder />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}
