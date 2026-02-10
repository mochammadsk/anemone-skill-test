import { useCallback, useEffect, useState } from 'react';

import { getDashboardSummary } from '@/api/dashboard';
import Loading from '@/components/Loading';
import PageLayout from '@/layouts';

type Summary = {
    total_orders: number;
    total_sales: number;
    status_summary: {
        pending: number;
        completed: number;
    };
};

export default function Dashboard() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [summary, setSummary] = useState<Summary | null>(null);

    const load = useCallback(async () => {
        try {
            setLoading(true);
            setError('');

            const res = await getDashboardSummary();
            setSummary(res.data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed load summary');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    return (
        <PageLayout title="Dashboard HO">
            {() => (
                <div>
                    <div className="mb-4">
                        <h1 className="text-xl font-bold text-gray-900">Dashboard HO</h1>
                        <p className="text-sm text-gray-500">Summary semua order outlet</p>
                    </div>

                    {error && (
                        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>
                    )}

                    {loading ? (
                        <Loading />
                    ) : !summary ? (
                        <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-600">No data</div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            {/* Total Orders */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                <div className="text-sm font-bold text-gray-700">Total Orders</div>
                                <div className="mt-2 text-2xl font-extrabold text-gray-900">{summary.total_orders}</div>
                            </div>

                            {/* Total Sales */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                <div className="text-sm font-bold text-gray-700">Total Sales</div>
                                <div className="mt-2 text-2xl font-extrabold text-gray-900">
                                    Rp. {Number(summary.total_sales).toLocaleString('id-ID')}
                                </div>
                            </div>

                            {/* Status */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                <div className="text-sm font-bold text-gray-700">Status Summary</div>

                                <div className="mt-3 space-y-2">
                                    <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                                        <span className="text-sm font-bold text-gray-700">Pending</span>
                                        <span className="text-sm font-extrabold text-yellow-700">{summary.status_summary.pending}</span>
                                    </div>

                                    <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                                        <span className="text-sm font-bold text-gray-700">Complete</span>
                                        <span className="text-sm font-extrabold text-emerald-700">{summary.status_summary.completed}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </PageLayout>
    );
}
