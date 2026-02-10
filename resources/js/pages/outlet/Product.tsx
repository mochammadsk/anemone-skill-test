import { useEffect, useState } from 'react';

import { getProducts, type Product } from '@/api/product';
import Pagination from '@/components/Pagination';
import ProductCard from '@/components/ProductCard';
import { useIsMobile } from '@/hooks/useIsMobile';
import PageLayout from '@/layouts';

export default function ProductPage() {
    const isMobile = useIsMobile();

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);

    const perPage = isMobile ? 3 : 6;

    async function load() {
        try {
            setLoading(true);
            const res = await getProducts(page, perPage);

            setProducts(res.data.data);
            setLastPage(res.data.last_page);
        } catch (err: any) {
            alert(err?.message || 'Failed fetch products');
        } finally {
            setLoading(false);
        }
    }

    // reload ketika page atau perPage berubah
    useEffect(() => {
        load();
    }, [page, perPage]);

    // kalau dari desktop -> mobile, reset page biar aman
    useEffect(() => {
        setPage(1);
    }, [perPage]);

    return (
        <PageLayout title="Products">
            {(user) => (
                <div>
                    <div className="mb-4">
                        <h1 className="text-xl font-bold text-gray-900">Products</h1>
                        <p className="text-sm text-gray-500">Showing {perPage} items per page</p>
                    </div>
                    {loading ? (
                        <div>Loading...</div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {products.map((p) => (
                                    <ProductCard key={p.id} product={p} />
                                ))}
                            </div>
                            <Pagination page={page} lastPage={lastPage} onChange={(p) => setPage(p)} />
                        </>
                    )}
                </div>
            )}
        </PageLayout>
    );
}
