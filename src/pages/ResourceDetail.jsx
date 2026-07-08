import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import Loader from '../components/Loader';
import { Calendar, User, ArrowLeft, ChevronRight } from 'lucide-react';

const ResourceDetail = () => {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResource = async () => {
      try {
        const res = await api.get(`/resources/${id}`);
        if (res.data.success) {
          setResource(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching resource:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchResource();
  }, [id]);

  if (loading) {
    return (
      <div className="py-24">
        <Loader />
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Article not found</h2>
        <p className="text-gray-400 mt-2">The care guide you are trying to access does not exist or has been deleted.</p>
        <Link to="/resources" className="inline-block mt-4 bg-primary-600 text-white font-bold px-6 py-3 rounded-xl text-sm transition">
          Back to Care Center
        </Link>
      </div>
    );
  }

  const { title, category, content, coverImage, author, createdAt } = resource;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in-up">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
        <Link to="/" className="hover:text-primary-600 transition">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/resources" className="hover:text-primary-600 transition">Care Resources</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-gray-700 truncate">{title}</span>
      </div>

      {/* Back Button */}
      <Link
        to="/resources"
        className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-primary-600 transition"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Care Center</span>
      </Link>

      {/* Article Container */}
      <article className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
        {/* Cover Photo */}
        <div className="aspect-[21/9] w-full bg-gray-50">
          <img
            src={coverImage || 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800'}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-8 sm:p-12 space-y-6">
          {/* Tag and Title */}
          <div className="space-y-3">
            <span className="inline-block text-[10px] font-extrabold uppercase bg-primary-50 text-primary-700 px-3 py-1.5 rounded-lg border border-primary-100 tracking-wider">
              {category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              {title}
            </h1>
          </div>

          {/* Author Block */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-gray-400 font-semibold border-y border-gray-50 py-4">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary-500" />
              <span>Written by {author?.name || 'PawHome Admin'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary-500" />
              <span>Published {new Date(createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
          </div>

          {/* Text Content */}
          <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-line space-y-4 font-normal">
            {content}
          </div>
        </div>
      </article>
    </div>
  );
};

export default ResourceDetail;
