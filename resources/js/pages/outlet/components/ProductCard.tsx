import { Layers, Minus, Package, Plus, Tag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { createOrder } from '@/api/order';
import type { Product } from '@/api/product';
import Button from '@/components/Button';
import Loading from '@/components/Loading';

type Props = {
    product: Product;
    onSuccessOrder?: () => void;
};

export default function ProductCard({ product, onSuccessOrder }: Props) {
    const [loading, setLoading] = useState(false);
    const [qty, setQty] = useState(1);

    const isOutOfStock = product.stock <= 0;

    useEffect(() => {
        if (isOutOfStock) {
            setQty(1);
            return;
        }

        setQty((prev) => {
            if (prev < 1) return 1;
            if (prev > product.stock) return product.stock;
            return prev;
        });
    }, [product.stock, isOutOfStock]);

    function decrease() {
        setQty((prev) => Math.max(1, prev - 1));
    }

    function increase() {
        setQty((prev) => Math.min(product.stock, prev + 1));
    }

    async function handleOrder() {
        if (loading) return;
        if (isOutOfStock) return;

        if (qty < 1) {
            toast.error('Quantity minimal 1');
            return;
        }

        if (qty > product.stock) {
            toast.error('Quantity melebihi stock');
            return;
        }

        try {
            setLoading(true);

            await createOrder({
                items: [
                    {
                        product_id: product.id,
                        quantity: qty,
                    },
                ],
            });

            toast.success('Success create order');

            setQty(1);
            onSuccessOrder?.();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Failed create order');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            className={`group w-full overflow-hidden rounded-2xl border bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                isOutOfStock ? 'border-red-200' : 'border-gray-200'
            }`}
        >
            {/* Header */}
            <div className="flex items-start justify-between gap-6">
                <div className="flex min-w-0 items-center gap-3">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${isOutOfStock ? 'bg-red-50' : 'bg-gray-100'}`}>
                        <Package className={`h-5 w-5 ${isOutOfStock ? 'text-red-500' : 'text-gray-700'}`} />
                    </div>

                    <div className="min-w-0">
                        <div className="truncate text-base font-bold text-gray-900">{product.name}</div>

                        <div className="mt-0.5 flex items-center gap-2 text-xs text-gray-500">
                            <Tag className="h-3.5 w-3.5" />
                            <span>ID: {product.id}</span>
                        </div>
                    </div>
                </div>

                {/* Stock Badge */}
                <div
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        isOutOfStock ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-700'
                    }`}
                >
                    {isOutOfStock ? 'Out of stock' : `Stock: ${product.stock}`}
                </div>
            </div>

            {/* Body */}
            <div className="mt-4 grid gap-3">
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-600">
                        <Layers className="h-4 w-4" />
                        Price
                    </div>
                    <div className="mt-1 text-lg font-extrabold text-gray-900">Rp {Number(product.price).toLocaleString('id-ID')}</div>
                </div>

                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3">
                    <div className="text-xs font-semibold text-gray-600">Status</div>

                    <div className={`mt-1 text-sm font-bold ${isOutOfStock ? 'text-red-600' : 'text-gray-900'}`}>
                        {isOutOfStock ? 'Need restock' : 'Available'}
                    </div>
                </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-8 grid items-center justify-center gap-3">
                {/* Qty Control */}
                <div className="flex items-center gap-2">
                    <Button onClick={decrease} disabled={loading || isOutOfStock || qty <= 1}>
                        <Minus className="h-4 w-4" />
                    </Button>

                    <div className="flex h-10 min-w-14 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm font-extrabold text-gray-900">
                        {qty}
                    </div>

                    <Button onClick={increase} disabled={loading || isOutOfStock || qty >= product.stock}>
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>

                {/* Order Button */}
                <Button
                    disabled={loading || isOutOfStock}
                    onClick={handleOrder}
                    className={`h-10 rounded-xl px-4 ${isOutOfStock ? 'bg-gray-100 text-gray-400' : 'bg-black text-white hover:bg-gray-900'}`}
                >
                    {loading ? <Loading /> : 'Order'}
                </Button>
            </div>
        </div>
    );
}
