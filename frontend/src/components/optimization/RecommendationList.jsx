import { useState } from 'react';
import RecommendationCard from './RecommendationCard';

export default function RecommendationList({ recommendations }) {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(recommendations.map(r => r.category))];
  
  const filtered = filter === 'All' ? recommendations : recommendations.filter(r => r.category === filter);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white">Recommendations</h3>
        <div className="flex gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filter === cat ? 'bg-gradient-brand text-white' : 'bg-brand-card text-slate-400 hover:text-white border border-brand-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        {filtered.map(rec => (
          <RecommendationCard key={rec.id} rec={rec} />
        ))}
        {filtered.length === 0 && (
          <div className="glass-card p-8 text-center text-slate-400">
            No recommendations found for this category.
          </div>
        )}
      </div>
    </div>
  );
}
