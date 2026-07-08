import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import Loader from '../../components/Loader';
import Toast from '../../components/Toast';
import { Calendar, Phone, MessageSquare, User, Check, X, ShieldAlert } from 'lucide-react';

const ManageApplications = ({ onMutation }) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ message: '', type: 'info' });

  const fetchApplications = async () => {
    try {
      const res = await api.get('/applications');
      if (res.data.success) {
        setApplications(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleResolve = async (appId, decision) => {
    try {
      const res = await api.patch(`/applications/${appId}`, { status: decision });
      if (res.data.success) {
        setToast({
          message: `Application has been successfully ${decision}!`,
          type: 'success',
        });
        fetchApplications();
        if (onMutation) onMutation();
      }
    } catch (err) {
      setToast({
        message: err.response?.data?.error || 'Failed to update application status',
        type: 'error',
      });
    }
  };

  if (loading) return <Loader />;

  const statusStyles = {
    pending: 'bg-amber-100 text-amber-800 border-amber-200',
    approved: 'bg-green-100 text-green-800 border-green-200',
    rejected: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="pb-4 border-b border-gray-50">
        <h2 className="text-xl font-bold text-gray-800">Manage Adoption Applications</h2>
      </div>

      {/* Listing */}
      {applications.length === 0 ? (
        <div className="text-center py-12 text-gray-400">No adoption applications have been submitted yet.</div>
      ) : (
        <div className="space-y-6">
          {applications.map((app) => {
            const { _id, pet, applicant, status, message, contactPhone, createdAt } = app;

            if (!pet) {
              return (
                <div key={_id} className="bg-gray-50 border border-gray-150 p-4 rounded-2xl flex items-center gap-2 text-xs font-semibold text-gray-400">
                  <ShieldAlert className="h-5 w-5 text-red-400 shrink-0" />
                  <span>This application concerns a pet that has since been deleted. Application ID: {_id}</span>
                </div>
              );
            }

            const isPending = status === 'pending';

            return (
              <div
                key={_id}
                className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row gap-6 hover:shadow-sm transition"
              >
                {/* Pet Summary */}
                <div className="md:w-48 shrink-0 flex flex-col gap-3">
                  <img
                    src={pet.images[0] || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=150'}
                    alt={pet.name}
                    className="w-full aspect-video md:aspect-square object-cover rounded-2xl bg-gray-50 border border-gray-50"
                  />
                  <div className="text-center md:text-left">
                    <span className="block font-bold text-gray-800 text-sm">{pet.name}</span>
                    <span className="text-[10px] text-gray-400 font-semibold">{pet.breed}</span>
                  </div>
                </div>

                {/* Application Details */}
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    {/* Applicant Info */}
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-1.5 text-sm font-bold text-gray-800">
                        <User className="h-4.5 w-4.5 text-primary-500" />
                        <span>Applicant: {applicant?.name || 'Deleted Account'}</span>
                      </div>
                      <span className="block text-gray-400 font-semibold ml-6">{applicant?.email || 'N/A'}</span>
                    </div>

                    {/* Status Badge */}
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase tracking-wider ${statusStyles[status]}`}
                    >
                      {status}
                    </span>
                  </div>

                  {/* Message & Contact */}
                  <div className="space-y-3">
                    <div className="bg-gray-50 border border-gray-100 p-3 rounded-2xl text-xs font-medium text-gray-600 flex items-start gap-2 leading-relaxed">
                      <MessageSquare className="h-4 w-4 text-primary-500 shrink-0 mt-0.5" />
                      <p><strong>Cover Letter:</strong> {message}</p>
                    </div>

                    <div className="flex flex-wrap gap-4 text-[11px] text-gray-400 font-semibold pl-1">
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

                  {/* Resolving Action Buttons */}
                  {isPending && (
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => handleResolve(_id, 'approved')}
                        className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center gap-1 shadow-sm transition"
                        id={`btn-approve-${_id}`}
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>Approve Application</span>
                      </button>
                      <button
                        onClick={() => handleResolve(_id, 'rejected')}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center gap-1 shadow-sm transition"
                        id={`btn-reject-${_id}`}
                      >
                        <X className="h-3.5 w-3.5" />
                        <span>Reject Application</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'info' })}
      />
    </div>
  );
};

export default ManageApplications;
