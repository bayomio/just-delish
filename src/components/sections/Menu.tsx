import { useState } from 'react';
import { menuData } from '../../data/menuData';
import CategoryFilter from '../menu/CategoryFilter';
import MenuCard from '../menu/MenuCard';

export default function Menu() {
  const [category, setCategory] = useState('all');

  const filtered = category === 'all'
    ? menuData
    : menuData.filter(item => item.category === category);

  return (
    <section className="py-24 px-8 bg-white" id="menu">
      <div className="text-center mb-16">
        <span className="inline-block text-orange font-semibold text-xs uppercase tracking-[0.15em] mb-3">Our Menu</span>
        <h2 className="font-display text-[2.8rem] font-bold text-dark mb-4">What's Cooking Today</h2>
        <p className="text-gray-500 max-w-[550px] mx-auto leading-relaxed">
          Explore our wide selection of delicious Nigerian dishes, freshly prepared and ready for delivery.
        </p>
      </div>

      <CategoryFilter selected={category} onSelect={setCategory} />

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-6">
        {filtered.map(item => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
