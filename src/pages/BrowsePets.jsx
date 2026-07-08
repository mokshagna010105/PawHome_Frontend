import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import PetCard from '../components/PetCard';
import Loader from '../components/Loader';
import Pagination from '../components/Pagination';
import { Search, Filter, RefreshCw } from 'lucide-react';

const BrowsePets = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [species, setSpecies] = useState('all');
  const [status, setStatus] = useState('available'); // Default search available pets
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1, limit: 9 });

  const fetchPets = async () => {
    setLoading(true);
    try {
      const res = await api.get('/pets', {
        params: {
          species,
          status,
          search,
          page,
          limit: 9,
        },
      });
      if (res.data.success) {
        setPets(res.data.data);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      console.error('Error fetching pets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPets();
  }, [species, status, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchPets();
  };

  const handleResetFilters = () => {
    setSearch('');
    setSpecies('all');
    setStatus('available');
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">Adoptable Pets Catalogue</h1>
        <p className="text-gray-400 mt-1 text-sm">Use the filters to find pets that fit your lifestyle and submit an application.</p>
      </div>

      {/* Filters and Search Bar */}
      <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-3">
          {/* Search Inputs */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, breed, or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm bg-gray-50/50"
              id="search-pets-input"
            />
          </div>
          <button
            type="submit"
            className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3 rounded-xl shadow-sm text-sm transition"
            id="search-pets-btn"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gray-50">
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            {/* Species Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-gray-400">Species:</span>
              <select
                value={species}
                onChange={(e) => {
                  setSpecies(e.target.value);
                  setPage(1);
                }}
                className="bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 font-semibold"
                id="filter-species"
              >
                <option value="all">All Species</option>
                <option value="dog">Dogs</option>
                <option value="cat">Cats</option>
                <option value="bird">Birds</option>
                <option value="other">Other Animals</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-gray-400">Adoption Status:</span>
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
                className="bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-700 font-semibold"
                id="filter-status"
              >
                <option value="all">All Statuses</option>
                <option value="available">Available</option>
                <option value="pending">Pending</option>
                <option value="adopted">Adopted</option>
              </select>
            </div>
          </div>

          {/* Reset Filters */}
          <button
            onClick={handleResetFilters}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-primary-600 font-semibold transition"
            id="reset-filters"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      </div>

      {/* Grid listing */}
      {loading ? (
        <div className="py-24">
          <Loader />
        </div>
      ) : pets.length === 0 ? (
        <div className="text-center py-24 bg-white border border-dashed border-gray-200 rounded-3xl space-y-3">
          <p className="text-gray-400 text-lg font-bold">No pets match your criteria</p>
          <p className="text-gray-300 text-sm">Try relaxing your search terms or selecting "All Species".</p>
          <button
            onClick={handleResetFilters}
            className="bg-primary-50 text-primary-600 font-bold px-4 py-2 rounded-xl text-xs hover:bg-primary-100 transition mt-2"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {pets.map((pet) => (
              <PetCard key={pet._id} pet={pet} />
            ))}
          </div>

          <Pagination
            pagination={pagination}
            onPageChange={(pageNumber) => setPage(pageNumber)}
          />
        </>
      )}
    </div>
  );
};

export default BrowsePets;
