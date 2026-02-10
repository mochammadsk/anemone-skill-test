import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { createProduct, getProducts, type Product } from '@/api/product';

import Button from '@/components/Button';
import Loading from '@/components/Loading';
import Pagination from '@/components/Pagination';
import PageLayout from '@/layouts';

export default function HoProductManagementPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const perPage = 10;
    const [name, setName] = useState('');
    const [price, setPrice] = useState<number>(0);
    const [stock, setStock] = useState<number>(0);
    const [saving, setSaving] = useState(false);

    const load = useCallback(async () => {
        try {
            setLoading(true);
            setError('');

            const res = await getProducts(page, perPage);

            setProducts(res.data.data);
            setLastPage(res.data.last_page);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed fetch products');
        } finally {
            setLoading(false);
        }
    }, [page]);

    useEffect(() => {
        load();
    }, [load]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (!name.trim()) {
            toast.error('Name is required');
            return;
        }
        if (price < 0) {
            toast.error('Price must be greater than 0');
            return;
        }
        if (stock < 0) {
            toast.error('Stock must be greater than 0');
            return;
        }

        try {
            setSaving(true);

            await createProduct({
                name: name.trim(),
                price: Number(price),
                stock: Number(stock),
            });

            toast.success('Product created');

            setName('');
            setPrice(0);
            setStock(0);

            setPage(1);
            load();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Failed create product');
        } finally {
            setSaving(false);
        }
    }

    return (
        <PageLayout title="HO - Product Management">
            {() => (
                <div className="space-y-6">
                    {/* Header */}
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Products</h1>
                        <p className="text-sm text-gray-500">Manage products</p>
                    </div>

                    {/* Form */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <h2 className="mb-4 text-sm font-bold text-gray-900">Create Product</h2>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-4">
                            {/* Name */}
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-600">Product Name</label>
                                <input
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Example: Teh Botol"
                                    className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm font-semibold outline-none focus:border-gray-400"
                                />
                            </div>
                            {/* Price */}
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-600">Price</label>
                                <input
                                    type="number"
                                    value={price}
                                    onChange={(e) => setPrice(Number(e.target.value))}
                                    placeholder="Example: 15000"
                                    className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm font-semibold outline-none focus:border-gray-400"
                                />
                            </div>
                            {/* Stock */}
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-600">Stock</label>
                                <input
                                    type="number"
                                    value={stock}
                                    onChange={(e) => setStock(Number(e.target.value))}
                                    placeholder="Example: 20"
                                    className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm font-semibold outline-none focus:border-gray-400"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="invisible text-xs font-bold">Action</label>
                                <Button type="submit" disabled={saving} className="h-11 w-full">
                                    {saving ? 'Saving...' : 'Create Product'}
                                </Button>
                            </div>
                        </form>
                    </div>

                    {/* Error */}
                    {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}

                    {/* Table */}
                    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
                        {loading ? (
                            <div className="p-5">
                                <Loading />
                            </div>
                        ) : products.length === 0 ? (
                            <div className="p-5 text-sm text-gray-600">Belum ada product.</div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead>
                                        <tr className="bg-gray-50 text-xs font-bold text-gray-600 uppercase">
                                            <th className="px-5 py-3">ID</th>
                                            <th className="px-5 py-3">Name</th>
                                            <th className="px-5 py-3">Price</th>
                                            <th className="px-5 py-3">Stock</th>
                                            <th className="px-5 py-3">Created</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {products.map((p) => (
                                            <tr key={p.id} className="border-t border-gray-100 hover:bg-gray-50">
                                                <td className="px-5 py-4 text-gray-900">{p.id}</td>

                                                <td className="px-5 py-4">
                                                    <div className="text-gray-900">{p.name}</div>
                                                </td>

                                                <td className="px-5 py-4 text-gray-900">Rp. {Number(p.price).toLocaleString('id-ID')}</td>

                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs ${
                                                            p.stock <= 0 ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                                                        }`}
                                                    >
                                                        {p.stock}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 text-gray-600">
                                                    {p.created_at
                                                        ? new Date(p.created_at).toLocaleDateString('id-ID', {
                                                              day: 'numeric',
                                                              month: 'long',
                                                              year: 'numeric',
                                                          })
                                                        : '-'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        <div className="border-t border-gray-100 px-5 py-4">
                            <Pagination page={page} lastPage={lastPage} onChange={setPage} />
                        </div>
                    </div>
                </div>
            )}
        </PageLayout>
    );
}
