type Props = {
    status: string;
};

export default function OrderStatusBadge({ status }: Props) {
    const s = status?.toLowerCase();

    const base = 'rounded-full px-3 py-1 text-xs font-bold border inline-flex items-center';

    if (s === 'pending') {
        return <span className={`${base} border-yellow-200 bg-yellow-50 text-yellow-700`}>Pending</span>;
    }

    if (s === 'completed') {
        return <span className={`${base} border-emerald-200 bg-emerald-50 text-emerald-700`}>Completed</span>;
    }

    return <span className={`${base} border-gray-200 bg-gray-50 text-gray-700`}>{status}</span>;
}
