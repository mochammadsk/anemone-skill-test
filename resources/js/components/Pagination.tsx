import Button from './Button';

type Props = {
    page: number;
    lastPage: number;
    onChange: (page: number) => void;
};

export default function Pagination({ page, lastPage, onChange }: Props) {
    if (lastPage <= 1) return null;

    const canPrev = page > 1;
    const canNext = page < lastPage;

    return (
        <div className="mt-6 flex items-center justify-center gap-2">
            <Button disabled={!canPrev} onClick={() => onChange(page - 1)}>
                Prev
            </Button>

            <div className="text-sm font-semibold text-gray-700">
                Page {page} of {lastPage}
            </div>

            <Button disabled={!canNext} onClick={() => onChange(page + 1)}>
                Next
            </Button>
        </div>
    );
}
