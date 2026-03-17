import { motion } from 'framer-motion';

interface Props {
  value: number | null | undefined;
  onChange?: (value: number) => void;
  height?: number;
}

export default function ProgressBar({ value, onChange, height = 4 }: Props) {
  const percent = value ?? 0;

  return (
    <div>
      <div className="flex-1 bg-dark-subtle rounded-full overflow-hidden" style={{ height }}>
        <motion.div
          className="h-full bg-accent rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        />
      </div>
      {onChange && (
        <input
          type="range"
          min={0}
          max={100}
          value={percent}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full mt-2 accent-[#34D399]"
        />
      )}
    </div>
  );
}
