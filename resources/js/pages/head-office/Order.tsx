import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { getOrders, type Order, updateOrderStatus } from '@/api/order';
import Button from '@/components/Button';
import Loading from '@/components/Loading';
import Pagination from '@/components/Pagination';

import OrderStatusBadge from '@/components/OrderStatusBadge';
import PageLayout from '@/layouts';

const STATUS_OPTIONS = ['pending', 'completed'] as const;

export default function HoOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);

    const [updatingId, setUpdatingId] = useState<number | null>(null);
    const [selectedStatus, setSelectedStatus] = useState<Record<number, string>>({});

    const perPage = 10;

    const load = useCallback(async () => {
        try {
            setLoading(true);
            setError('');

            const res = await getOrders(page, perPage);

            setOrders(res.data.data);
            setLastPage(res.data.last_page);

            const init: Record<number, string> = {};
            res.data.data.forEach((o) => {
                init[o.id] = o.status;
            });
            setSelectedStatus(init);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed fetch orders');
        } finally {
            setLoading(false);
        }
    }, [page]);

    useEffect(() => {
        load();
    }, [load]);

    async function handleUpdateStatus(order: Order) {
        const newStatus = selectedStatus[order.id];

        if (!newStatus) return;

        try {
            setUpdatingId(order.id);

            await updateOrderStatus(order.id, newStatus);

            toast.success(`Order #${order.id} updated to ${newStatus}`);
            load();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Failed update status');
        } finally {
            setUpdatingId(null);
        }
    }

    return (
        <PageLayout title="HO - Orders">
            {() => (
                <div>
                    <div className="mb-4">
                        <h1 className="text-xl font-bold text-gray-900">Orders</h1>
                        <p className="text-sm text-gray-500">Manage orders</p>
                    </div>

                    {error && (
                        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>
                    )}

                    {loading ? (
                        <Loading />
                    ) : orders.length === 0 ? (
                        <div className="rounded-xl border border-gray-200 bg-white p-6 text-sm text-gray-600">No orders</div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => {
                                const isUpdating = updatingId === order.id;

                                return (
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

                                                <div className="mt-2 text-xs text-gray-700">
                                                    Outlet:{' '}
                                                    <span className="font-semibold">{order.outlet?.name || `Outlet #${order.outlet_id}`}</span>
                                                </div>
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

                                            {/* Status Action */}
                                            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="text-sm font-bold text-gray-700">Update Status:</div>

                                                    <select
                                                        value={selectedStatus[order.id] || order.status}
                                                        onChange={(e) =>
                                                            setSelectedStatus((prev) => ({
                                                                ...prev,
                                                                [order.id]: e.target.value,
                                                            }))
                                                        }
                                                        className="h-10 rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold"
                                                    >
                                                        {STATUS_OPTIONS.map((s) => (
                                                            <option key={s} value={s}>
                                                                {s}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                <Button
                                                    disabled={isUpdating}
                                                    onClick={() => handleUpdateStatus(order)}
                                                    className="h-10 rounded-xl bg-black px-4 hover:bg-gray-900"
                                                >
                                                    {isUpdating ? <Loading /> : 'Save'}
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                            <Pagination page={page} lastPage={lastPage} onChange={(p) => setPage(p)} />
                        </div>
                    )}
                </div>
            )}
        </PageLayout>
    );
}
