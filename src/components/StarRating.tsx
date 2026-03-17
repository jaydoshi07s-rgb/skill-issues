import { Star } from 'lucide-react';

interface Props {
  value: number;
  onChange?: (value: number) => void;
}

export default function StarRating({ value, onChange }: Props) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange?.(star)}
          className={`transition-colors ${onChange ? 'cursor-pointer' : 'cursor-default'}`}
          disabled={!onChange}
        >
          <Star
            size={18}
            className={star <= value ? 'fill-yellow-400 text-yellow-400' : 'text-text-muted opacity-30 hover:text-yellow-400'}
          />
        </button>
      ))}
    </div>
  );
}
