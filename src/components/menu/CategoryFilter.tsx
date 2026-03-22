import { CATEGORIES } from '../../data/categories';

interface Props {
  selected: string;
  onSelect: (key: string) => void;
}

export default function CategoryFilter({ selected, onSelect }: Props) {
  return (
    <div className="menu-categories flex justify-center gap-3 mb-12 flex-wrap overflow-x-auto whitespace-nowrap pb-2" style={{ scrollbarWidth: 'thin' }}>
      {CATEGORIES.map(cat => (
        <button
          key={cat.key}
          onClick={() => onSelect(cat.key)}
          className={`px-6 py-2.5 border-2 rounded-full cursor-pointer font-medium text-sm transition-all font-sans
            ${selected === cat.key
              ? 'border-orange bg-orange text-white'
              : 'border-gray-200 bg-transparent text-dark hover:border-orange hover:bg-orange hover:text-white'
            }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
