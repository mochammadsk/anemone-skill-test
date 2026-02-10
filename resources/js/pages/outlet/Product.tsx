import { useCallback, useEffect, useState } from 'react';

import { getProducts, type Product } from '@/api/product';
import Loading from '@/components/Loading';
import Pagination from '@/components/Pagination';
import ProductCard from '@/pages/outlet/components/ProductCard';

import { useIsMobile } from '@/hooks/useIsMobile';
import PageLayout from '@/layouts';

export default function ProductPage() {
    const isMobile = useIsMobile();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const perPage = isMobile ? 3 : 6;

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
    }, [page, perPage]);

    useEffect(() => {
        load();
    }, [load]);

    useEffect(() => {
        setPage(1);
    }, [perPage]);

    return (
        <PageLayout title="Products">
            {() => (
                <div>
                    <div className="mb-4">
                        <h1 className="text-xl font-bold text-gray-900">Products</h1>
                        <p className="text-sm text-gray-500">Showing {perPage} items per page</p>
                    </div>
                    {loading ? (
                        <Loading />
                    ) : (
                        <div>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                {products.map((p) => (
                                    <ProductCard key={p.id} product={p} onSuccessOrder={load} />
                                ))}
                            </div>
                            <Pagination page={page} lastPage={lastPage} onChange={(p) => setPage(p)} />
                        </div>
                    )}

                    {error && (
                        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>
                    )}
                </div>
            )}
        </PageLayout>
    );
}
