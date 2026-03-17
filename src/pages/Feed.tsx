import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import PlaylistCard from '@/components/PlaylistCard';
import CategoryPills from '@/components/CategoryPills';
import SkeletonCard from '@/components/SkeletonCard';
import { PlaylistWithStats } from '@/lib/types';

const categories = ['Coding', 'Design', 'Video Editing', 'Drawing', 'Music', 'Data Science', 'Photography', 'Marketing'];

export default function Feed() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || '');
  const [trending, setTrending] = useState<PlaylistWithStats[]>([]);
  const [recommended, setRecommended] = useState<PlaylistWithStats[]>([]);
  const [beginner, setBeginner] = useState<PlaylistWithStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      let trendingQuery = supabase.from('playlists').select('*').order('created_at', { ascending: false }).limit(4);
      let recommendedQuery = supabase.from('playlists').select('*').order('created_at', { ascending: false }).limit(4);
      let beginnerQuery = supabase.from('playlists').select('*').eq('skill_level', 'Beginner').limit(4);

      if (activeCategory) {
        trendingQuery = trendingQuery.eq('category', activeCategory);
        recommendedQuery = recommendedQuery.eq('category', activeCategory);
        beginnerQuery = beginnerQuery.eq('category', activeCategory);
      }

      if (search) {
        const filter = `title.ilike.%${search}%,creator.ilike.%${search}%`;
        trendingQuery = trendingQuery.or(filter);
        recommendedQuery = recommendedQuery.or(filter);
        beginnerQuery = beginnerQuery.or(filter);
      }

      const [t, r, b] = await Promise.all([trendingQuery, recommendedQuery, beginnerQuery]);
      setTrending(t.data || []);
      setRecommended(r.data || []);
      setBeginner(b.data || []);
      setLoading(false);
    };
    fetchAll();
  }, [activeCategory, search]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat) {
      setSearchParams({ category: cat });
    } else {
      setSearchParams({});
    }
  };

  const renderSection = (title: string, data: PlaylistWithStats[]) => (
    <section className="mb-12">
      <h2 className="text-xl font-heading font-bold mb-6">{title}</h2>
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : data.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.map(p => <PlaylistCard key={p.id} playlist={p} />)}
        </div>
      ) : (
        <p className="text-text-muted text-sm">No playlists found.</p>
      )}
    </section>
  );

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <h1 className="text-2xl font-heading font-extrabold">Discover Playlists</h1>
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search playlists or creators"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-dark-card border border-dark-border rounded-full pl-10 pr-4 py-2.5 text-sm text-[#F5F5F5] placeholder:text-text-muted focus:outline-none focus:border-accent transition-all w-64"
            />
          </div>
        </div>

        <div className="mb-8">
          <CategoryPills categories={categories} active={activeCategory} onChange={handleCategoryChange} />
        </div>

        {renderSection('Trending This Week', trending)}
        {renderSection('Most Recommended', recommended)}
        {renderSection('Beginner Friendly', beginner)}
      </div>
    </div>
  );
}
