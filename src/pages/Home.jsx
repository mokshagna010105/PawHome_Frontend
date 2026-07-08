import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import PetCard from '../components/PetCard';
import Loader from '../components/Loader';
import { Heart, Compass, BookOpen, Star, Sparkles } from 'lucide-react';

const Home = () => {
  const [featuredPets, setFeaturedPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/pets?limit=3&status=available');
        if (res.data.success) {
          setFeaturedPets(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching featured pets:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="space-y-20 pb-20 animate-fade-in-up">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-50/50 via-white to-green-100/30 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-100 text-primary-800 text-xs font-bold uppercase tracking-wider animate-pulse">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Bring Happiness Home</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-none">
              Find Your Perfect <br />
              <span className="text-primary-600">Furry Companion</span>
            </h1>
            
            <p className="text-lg text-gray-500 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Every adoptable pet has a story and is waiting to write their next chapter with you. Start browsing dogs, cats, birds, and other animals today.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Link
                to="/pets"
                className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 flex items-center justify-center gap-2 group text-base"
                id="hero-browse-btn"
              >
                <Compass className="h-5 w-5" />
                <span>Browse Adoptable Pets</span>
              </Link>
              <Link
                to="/about"
                className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 font-bold px-8 py-4 rounded-2xl transition duration-300 flex items-center justify-center gap-2 text-base"
              >
                <span>How It Works</span>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center">
            {/* Glowing Backdrop Circle */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary-400 to-green-500 opacity-20 blur-2xl w-80 h-80 animate-float" />
            <img
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600"
              alt="Happy dog and cat"
              className="relative rounded-3xl shadow-2xl object-cover aspect-square w-full max-w-md border-4 border-white animate-float"
            />
          </div>
        </div>
      </section>

      {/* Stats Board */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
            <span className="block text-4xl font-extrabold text-primary-600 mb-2">1,200+</span>
            <span className="text-gray-500 font-semibold uppercase text-xs tracking-wider">Pets Adopted</span>
          </div>
          <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
            <span className="block text-4xl font-extrabold text-primary-600 mb-2">150+</span>
            <span className="text-gray-500 font-semibold uppercase text-xs tracking-wider">Active Shelters</span>
          </div>
          <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
            <span className="block text-4xl font-extrabold text-primary-600 mb-2">100%</span>
            <span className="text-gray-500 font-semibold uppercase text-xs tracking-wider">Free to Platform</span>
          </div>
        </div>
      </section>

      {/* Featured Pets Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gray-100 pb-5">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Featured Adoptable Pets</h2>
            <p className="text-gray-400 mt-1 text-sm">Meet some of our newest members looking for a cozy home.</p>
          </div>
          <Link
            to="/pets"
            className="flex items-center gap-1 text-primary-600 hover:text-primary-700 font-bold text-sm"
          >
            <span>View All Pets</span>
            <span>&rarr;</span>
          </Link>
        </div>

        {loading ? (
          <div className="py-12">
            <Loader />
          </div>
        ) : featuredPets.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            No adoptable pets found. Check back soon!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPets.map((pet) => (
              <PetCard key={pet._id} pet={pet} />
            ))}
          </div>
        )}
      </section>

      {/* CTA Guide and Resources Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary-900 rounded-[2rem] text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-xl">
          {/* Subtle background bubble */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-800 rounded-full opacity-30 blur-3xl translate-x-20 -translate-y-20" />

          <div className="max-w-2xl relative z-10 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Ready to Expand Your Family?
            </h2>
            <p className="text-primary-100 text-sm sm:text-base leading-relaxed">
              Adopting is a lifetime commitment, but the reward is unmatched. Read through our expert care guides on nutrition, training, and healthcare to prepare yourself.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/pets"
                className="bg-white hover:bg-primary-50 text-primary-900 font-bold px-6 py-3 rounded-xl transition shadow text-sm"
              >
                Find a Pet
              </Link>
              <Link
                to="/resources"
                className="bg-primary-700 hover:bg-primary-600 text-white font-bold px-6 py-3 rounded-xl border border-primary-600 transition flex items-center gap-1.5 text-sm"
              >
                <BookOpen className="h-4 w-4" />
                <span>Read Care Articles</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
