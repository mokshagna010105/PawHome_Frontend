import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import Loader from '../components/Loader';
import { Search, BookOpen, Clock, Calendar } from 'lucide-react';

const CareResources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const fetchResources = async () => {
    setLoading(true);
    try {
      const res = await api.get('/resources', {
        params: {
          category,
          search,
        },
      });
      if (res.data.success) {
        setResources(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching resources:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [category]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchResources();
  };

  const categories = [
    { value: 'all', label: 'All Guides' },
    { value: 'nutrition', label: 'Nutrition' },
    { value: 'health', label: 'Health Care' },
    { value: 'training', label: 'Behavioral Training' },
    { value: 'grooming', label: 'Grooming Tips' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">Pet Care & Guidance Center</h1>
        <p className="text-gray-400 text-sm">
          Discover expert advice, health recommendations, grooming manuals, and nutritional checklists to keep your pet happy and healthy.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row items-center gap-4 justify-between bg-white border border-gray-100 p-4 rounded-2xl shadow-sm">
        {/* Categories Bar */}
        <div className="flex items-center gap-1 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`px-4 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition ${
                category === cat.value
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-white text-gray-500 hover:text-primary-600 hover:bg-gray-50'
              }`}
              id={`cat-${cat.value}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full md:w-80">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search guides..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary-500 text-xs bg-gray-50/50"
              id="search-resources-input"
            />
          </div>
          <button
            type="submit"
            className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Articles Grid */}
      {loading ? (
        <div className="py-24">
          <Loader />
        </div>
      ) : resources.length === 0 ? (
        <div className="text-center py-24 bg-white border border-dashed border-gray-200 rounded-3xl">
          <p className="text-gray-400 font-bold">No articles found in this category.</p>
          <p className="text-gray-300 text-sm mt-1">Try broadening your search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((article) => {
            const { _id, title, category: catTag, coverImage, author, createdAt, content } = article;
            const snippet = content.length > 120 ? `${content.substring(0, 120)}...` : content;
            
            return (
              <article
                key={_id}
                className="bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group"
              >
                {/* Cover Photo */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-gray-50 relative">
                  <img
                    src={coverImage || 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600'}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase bg-white/95 text-primary-700 px-2.5 py-1 rounded-lg shadow-sm border border-primary-100 tracking-wider">
                    {catTag}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-grow space-y-4">
                  <h2 className="text-lg font-bold text-gray-800 line-clamp-2 group-hover:text-primary-600 transition duration-200">
                    <Link to={`/resources/${_id}`}>{title}</Link>
                  </h2>

                  <p className="text-gray-500 text-xs leading-relaxed flex-grow line-clamp-3">{snippet}</p>

                  <div className="flex items-center justify-between text-[11px] text-gray-400 pt-4 border-t border-gray-50 mt-auto font-medium">
                    <span>By {author?.name || 'PawHome Admin'}</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>

                  <Link
                    to={`/resources/${_id}`}
                    className="w-full flex items-center justify-center gap-1 bg-gray-50 hover:bg-primary-600 text-gray-700 hover:text-white font-bold py-2 px-4 rounded-xl transition text-xs"
                    id={`read-article-${_id}`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Read Article</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CareResources;
