import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Loader from '../components/Loader';
import Toast from '../components/Toast';
import { MapPin, Heart, ShieldAlert, Check, X as XIcon, ChevronRight } from 'lucide-react';

const PetDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);

  // Form Fields
  const [message, setMessage] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  
  // Toast state
  const [toast, setToast] = useState({ message: '', type: 'info' });

  // Load pet details
  useEffect(() => {
    const fetchPet = async () => {
      try {
        const res = await api.get(`/pets/${id}`);
        if (res.data.success) {
          setPet(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching pet:', err);
        setToast({ message: 'Failed to load pet details', type: 'error' });
      } finally {
        setLoading(false);
      }
    };
    fetchPet();
  }, [id]);

  const handleSubmitApplication = async (e) => {
    e.preventDefault();
    if (!message.trim() || !contactPhone.trim()) {
      setToast({ message: 'Please fill out all fields', type: 'warning' });
      return;
    }

    setSubmitLoading(true);
    try {
      const res = await api.post('/applications', {
        petId: id,
        message,
        contactPhone,
      });

      if (res.data.success) {
        setToast({
          message: 'Adoption application submitted successfully! You can track it in My Applications.',
          type: 'success',
        });
        setMessage('');
        setContactPhone('');
        
        // Refresh pet details to update status if it changed
        const refreshPet = await api.get(`/pets/${id}`);
        if (refreshPet.data.success) {
          setPet(refreshPet.data.data);
        }
      }
    } catch (err) {
      setToast({
        message: err.response?.data?.error || 'Failed to submit application',
        type: 'error',
      });
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24">
        <Loader />
      </div>
    );
  }

  if (!pet) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Pet not found</h2>
        <p className="text-gray-400 mt-2">The pet details you are looking for do not exist or were deleted.</p>
        <Link to="/pets" className="inline-block mt-4 bg-primary-600 text-white font-bold px-6 py-3 rounded-xl text-sm transition">
          Back to Catalogue
        </Link>
      </div>
    );
  }

  const { name, breed, age, gender, size, description, images, healthCare, status, location } = pet;
  const isAvailable = status === 'available';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in-up">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400">
        <Link to="/" className="hover:text-primary-600 transition">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/pets" className="hover:text-primary-600 transition">Browse Pets</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-gray-700">{name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Image Gallery and Info Card */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
            <div className="aspect-video w-full bg-gray-50 relative">
              <img
                src={images[0] || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600'}
                alt={name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 uppercase tracking-wider text-xs font-bold px-3 py-1.5 rounded-full border bg-white shadow-sm">
                Status: <span className={isAvailable ? 'text-green-600 font-extrabold' : 'text-amber-600 font-extrabold'}>{status}</span>
              </span>
            </div>
            {/* Small Thumbnails Row if multi images */}
            {images.length > 1 && (
              <div className="flex gap-2 p-4 border-t border-gray-50 overflow-x-auto">
                {images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${name}-${i}`}
                    className="w-20 h-14 rounded-lg object-cover border border-gray-150 cursor-pointer hover:opacity-85 transition"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Description & Health info */}
          <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Meet {name}</h2>
              <p className="text-gray-600 mt-3 text-sm leading-relaxed whitespace-pre-line">{description}</p>
            </div>

            <hr className="border-gray-100" />

            {/* Health Info Block */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-800">Health & Medical Check</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-2xl">
                  {healthCare?.vaccinated ? (
                    <span className="p-1 bg-green-100 text-green-700 rounded-full"><Check className="h-4 w-4" /></span>
                  ) : (
                    <span className="p-1 bg-red-100 text-red-700 rounded-full"><XIcon className="h-4 w-4" /></span>
                  )}
                  <span className="text-xs font-semibold text-gray-700">Vaccinated</span>
                </div>

                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-2xl">
                  {healthCare?.neutered ? (
                    <span className="p-1 bg-green-100 text-green-700 rounded-full"><Check className="h-4 w-4" /></span>
                  ) : (
                    <span className="p-1 bg-red-100 text-red-700 rounded-full"><XIcon className="h-4 w-4" /></span>
                  )}
                  <span className="text-xs font-semibold text-gray-700">Neutered / Spayed</span>
                </div>
              </div>
              
              {healthCare?.medicalNotes && (
                <div className="p-4 bg-primary-50 rounded-2xl text-xs font-medium text-primary-900 border border-primary-100">
                  <span className="block font-bold mb-1 uppercase tracking-wider">Medical Notes:</span>
                  <p>{healthCare.medicalNotes}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Key Details & Application Form */}
        <div className="lg:col-span-5 space-y-6">
          {/* Key Details Card */}
          <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm space-y-5">
            <div>
              <span className="text-xs font-bold text-primary-600 uppercase tracking-widest">{pet.species}</span>
              <h1 className="text-3xl font-extrabold text-gray-800 mt-1">{name}</h1>
              <p className="text-gray-400 text-sm font-semibold">{breed}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-gray-50/70 p-3 rounded-2xl border border-gray-100/50">
                <span className="block text-[10px] uppercase text-gray-400 font-bold tracking-wider">Age</span>
                <span className="text-xs font-extrabold text-gray-700">{age}</span>
              </div>
              <div className="bg-gray-50/70 p-3 rounded-2xl border border-gray-100/50">
                <span className="block text-[10px] uppercase text-gray-400 font-bold tracking-wider">Gender</span>
                <span className="text-xs font-extrabold text-gray-700">{gender}</span>
              </div>
              <div className="bg-gray-50/70 p-3 rounded-2xl border border-gray-100/50">
                <span className="block text-[10px] uppercase text-gray-400 font-bold tracking-wider">Size</span>
                <span className="text-xs font-extrabold text-gray-700">{size}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-gray-50 p-3.5 rounded-2xl">
              <MapPin className="h-4 w-4 text-primary-500 shrink-0" />
              <span>Location: {location}</span>
            </div>
          </div>

          {/* Adoption Application form section */}
          <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-gray-800">Apply for Adoption</h3>
            
            {!user ? (
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-center space-y-3">
                <ShieldAlert className="h-6 w-6 text-amber-500 mx-auto" />
                <p className="text-xs font-semibold text-gray-500 leading-relaxed">
                  You need to be logged in to apply for {name}. Register or log in to continue.
                </p>
                <div className="flex gap-2">
                  <Link
                    to="/login"
                    className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold py-2 rounded-xl text-xs transition"
                    id="btn-apply-login"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="flex-1 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 font-bold py-2 rounded-xl text-xs transition"
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            ) : user.role === 'admin' ? (
              <div className="p-4 bg-amber-50 text-amber-800 rounded-2xl text-xs font-medium border border-amber-100 flex items-start gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-500" />
                <p>Administrative profiles are restricted from submitting adoption requests.</p>
              </div>
            ) : status === 'adopted' ? (
              <div className="p-4 bg-blue-50 text-blue-800 rounded-2xl text-xs font-medium border border-blue-100 flex items-start gap-2">
                <Check className="h-4 w-4 shrink-0 text-blue-500" />
                <p>{name} has already found a loving home and is adopted.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="contactPhone" className="text-xs font-bold text-gray-500">Contact Number</label>
                  <input
                    type="tel"
                    id="contactPhone"
                    placeholder="e.g. 555-0199"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm bg-gray-50/50"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="message" className="text-xs font-bold text-gray-500">Introduce Yourself</label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about yourself, your home environment, and why you want to adopt this pet..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm bg-gray-50/50 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitLoading}
                  className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-2xl shadow hover:shadow-lg transition disabled:opacity-50 text-sm"
                  id="btn-submit-application"
                >
                  {submitLoading ? 'Submitting...' : 'Submit Adoption Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'info' })}
      />
    </div>
  );
};

export default PetDetail;
