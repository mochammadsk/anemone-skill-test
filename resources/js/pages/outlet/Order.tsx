import { useCallback, useEffect, useState } from 'react';

import { getOrders, type Order } from '@/api/order';
import Loading from '@/components/Loading';
import Pagination from '@/components/Pagination';

import OrderStatusBadge from '@/components/OrderStatusBadge';

import PageLayout from '@/layouts';

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);

    const perPage = 10;

    const load = useCallback(async () => {
        try {
            setLoading(true);
            setError('');

            const res = await getOrders(page, perPage);

            setOrders(res.data.data);
            setLastPage(res.data.last_page);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed fetch orders');
        } finally {
            setLoading(false);
        }
    }, [page]);

    useEffect(() => {
        load();
    }, [load]);

    return (
        <PageLayout title="Orders">
            {() => (
                <div>
                    <div className="mb-4">
                        <h1 className="text-xl font-bold text-gray-900">Orders</h1>
                        <p className="text-sm text-gray-500">Order history</p>
                    </div>

                    {error && (
                        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>
                    )}

                    {loading ? (
                        <Loading />
                    ) : orders.length === 0 ? (
                        <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-600">Belum ada order.</div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div key={order.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                                    {/* Header */}
                                    <div className="flex items-start justify-between gap-4 border-b border-gray-100 bg-gray-50 px-5 py-4">
                                        <div>
                                            <div className="text-sm font-bold text-gray-900">Order #{order.id}</div>
                                            <div className="mt-1 text-xs text-gray-500">
                                                {order.created_at
                                                    ? new Date(order.created_at).toLocaleDateString('id-ID', {
                                                          day: 'numeric',
                                                          month: 'long',
                                                          year: 'numeric',
                                                          hour: 'numeric',
                                                          minute: 'numeric',
                                                          second: 'numeric',
                                                      })
                                                    : '-'}
                                            </div>

                                            {order.outlet && (
                                                <div className="mt-1 text-xs text-gray-600">
                                                    Outlet: <span className="font-semibold">{order.outlet.name}</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex flex-col items-end gap-2">
                                            <OrderStatusBadge status={order.status} />

                                            <div className="text-base font-extrabold text-gray-900">
                                                Rp {Number(order.total_price).toLocaleString('id-ID')}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Items */}
                                    <div className="px-5 py-4">
                                        <div className="space-y-2">
                                            {order.items.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-4 py-3"
                                                >
                                                    <div className="min-w-0">
                                                        <div className="truncate text-sm font-bold text-gray-900">
                                                            {item.product?.name || `Product #${item.product_id}`}
                                                        </div>
                                                        <div className="text-xs text-gray-500">Qty: {item.quantity}</div>
                                                    </div>

                                                    <div className="text-sm font-bold text-gray-900">
                                                        Rp {Number(item.price * item.quantity).toLocaleString('id-ID')}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <Pagination page={page} lastPage={lastPage} onChange={(p) => setPage(p)} />
                        </div>
                    )}
                </div>
            )}
        </PageLayout>
    );
}
