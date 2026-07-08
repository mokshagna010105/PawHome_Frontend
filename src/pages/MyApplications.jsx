import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import Loader from '../components/Loader';
import { Calendar, Phone, MessageSquare, Compass, ShieldAlert } from 'lucide-react';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyApplications = async () => {
      try {
        const res = await api.get('/applications/me');
        if (res.data.success) {
          setApplications(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching applications:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyApplications();
  }, []);

  const statusStyles = {
    pending: 'bg-amber-100 text-amber-800 border-amber-200',
    approved: 'bg-green-100 text-green-800 border-green-200',
    rejected: 'bg-red-100 text-red-800 border-red-200',
  };

  if (loading) {
    return (
      <div className="py-24">
        <Loader />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">My Adoption Applications</h1>
        <p className="text-gray-400 mt-1 text-sm">Track the status of the pets you have applied to adopt.</p>
      </div>

      {/* List */}
      {applications.length === 0 ? (
        <div className="text-center py-20 bg-white border border-dashed border-gray-200 rounded-3xl space-y-4">
          <Compass className="h-10 w-10 text-gray-300 mx-auto" />
          <p className="text-gray-400 text-base font-bold">You haven't submitted any adoption applications yet</p>
          <p className="text-gray-300 text-xs">Browse our adoptable pets catalog and apply today!</p>
          <Link
            to="/pets"
            className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm transition"
          >
            Find a Pet
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {applications.map((app) => {
            const { _id, pet, status, message, contactPhone, createdAt } = app;

            if (!pet) {
              return (
                <div key={_id} className="bg-white border border-gray-100 p-6 rounded-2xl flex items-center gap-2 text-xs font-semibold text-gray-400">
                  <ShieldAlert className="h-5 w-5 text-red-400 shrink-0" />
                  <span>This pet listing was deleted by shelter administrators.</span>
                </div>
              );
            }

            const { name, breed, age, images } = pet;
            const imageUrl = images && images.length > 0
              ? images[0]
              : 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600';

            return (
              <div
                key={_id}
                className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row hover:shadow-md transition duration-300"
              >
                {/* Pet Image */}
                <div className="md:w-56 aspect-video md:aspect-square shrink-0 bg-gray-50">
                  <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
                </div>

                {/* Details info */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">
                        Application for <Link to={`/pets/${pet._id}`} className="text-primary-600 hover:underline">{name}</Link>
                      </h3>
                      <p className="text-gray-400 text-xs font-semibold">{breed} &bull; {age}</p>
                    </div>

                    {/* Status Badge */}
                    <span
                      className={`text-xs font-extrabold px-3 py-1 rounded-full border uppercase tracking-wider ${statusStyles[status]}`}
                      id={`status-${_id}`}
                    >
                      {status}
                    </span>
                  </div>

                  {/* Submission review */}
                  <div className="space-y-2 text-xs font-medium text-gray-600">
                    <p className="flex items-start gap-1.5 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
                      <MessageSquare className="h-4 w-4 text-primary-500 mt-0.5 shrink-0" />
                      <span><strong>My Message:</strong> {message}</span>
                    </p>
                    <div className="flex flex-wrap gap-4 text-[11px] text-gray-400">
                      <span className="flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5" />
                        <span>Phone: {contactPhone}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Applied on {new Date(createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyApplications;
