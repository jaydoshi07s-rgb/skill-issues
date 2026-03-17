interface Props {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}

export default function CategoryPills({ categories, active, onChange }: Props) {
  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
      <button
        onClick={() => onChange('')}
        className="flex-shrink-0 px-5 py-2 rounded-full text-sm font-bold border transition-all duration-200"
        style={
          active === ''
            ? { background: 'rgba(52,211,153,0.1)', borderColor: 'rgba(52,211,153,0.3)', color: '#34D399', fontWeight: 600 }
            : { background: 'transparent', borderColor: '#2a2a2a', color: '#888888' }
        }
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className="flex-shrink-0 px-5 py-2 rounded-full text-sm font-bold border transition-all duration-200"
          style={
            active === cat
              ? { background: 'rgba(52,211,153,0.1)', borderColor: 'rgba(52,211,153,0.3)', color: '#34D399', fontWeight: 600 }
              : { background: 'transparent', borderColor: '#2a2a2a', color: '#888888' }
          }
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
