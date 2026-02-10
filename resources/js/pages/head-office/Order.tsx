import PageLayout from '@/layouts';

export default function Products() {
    return (
        <PageLayout title="Order">
            {(user) => (
                <div className="rounded-xl bg-white p-6 shadow">
                    <p className="font-semibold">Order</p>
                </div>
            )}
        </PageLayout>
    );
}
