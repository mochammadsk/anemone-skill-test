import { Navigate, Route, Routes } from 'react-router-dom';

import HeadOfficeOrder from '@/pages/head-office/Order';
import HeadOfficeProduct from '@/pages/head-office/Product';
import Login from '@/pages/Login';
import OutletOrder from '@/pages/outlet/Order';
import OutletProduct from '@/pages/outlet/Product';

import Dashboard from '@/pages/head-office/Dashboard';
import '../css/app.css';

export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            {/* Head Office */}
            <Route path="/head-office">
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="products" element={<HeadOfficeProduct />} />
                <Route path="orders" element={<HeadOfficeOrder />} />
            </Route>

            {/* Outlet */}
            <Route path="/outlet">
                <Route path="products" element={<OutletProduct />} />
                <Route path="orders" element={<OutletOrder />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}
