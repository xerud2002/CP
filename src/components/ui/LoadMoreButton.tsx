'use client';

interface LoadMoreButtonProps {
  onClick: () => void;
  loading?: boolean;
  /** Optional "X din Y" hint shown next to the button */
  loadedCount?: number;
  totalCount?: number;
  label?: string;
}

export default function LoadMoreButton({
  onClick,
  loading = false,
  loadedCount,
  totalCount,
  label = 'Încarcă mai multe',
}: LoadMoreButtonProps) {
  return (
    <div className="flex flex-col items-center gap-1.5 pt-3">
      <button
        type="button"
        onClick={onClick}
        disabled={loading}
        className="btn-secondary px-4 py-2 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Se încarcă...' : label}
      </button>
      {loadedCount !== undefined && totalCount !== undefined && (
        <span className="text-gray-500 text-xs">
          Afișate {loadedCount} din {totalCount}
        </span>
      )}
    </div>
  );
}
