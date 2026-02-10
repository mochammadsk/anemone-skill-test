import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { login } from '@/api/auth';
import Button from '@/components/Button';
import Loading from '@/components/Loading';
import AuthLayout from '@/layouts/AuthLayout';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        try {
            setLoading(true);
            setError('');

            const { user } = await login(email, password);

            if (user.role === 'Head Office') {
                navigate('/head-office/dashboard', { replace: true });
            } else if (user.role === 'Outlet') {
                navigate('/outlet/products', { replace: true });
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Login error');
        } finally {
            setLoading(false);
        }
    }

    return (
        <AuthLayout title="Login" subtitle="Please login to your account.">
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                    <label className="text-sm font-semibold text-gray-700">Email</label>
                    <input
                        type="email"
                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label className="text-sm font-semibold text-gray-700">Password</label>
                    <input
                        type="password"
                        className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-gray-300"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}

                <div className="flex justify-center">
                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? <Loading /> : 'Login'}
                    </Button>
                </div>
            </form>
        </AuthLayout>
    );
}
