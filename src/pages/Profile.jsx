import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Calendar } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 animate-fade-in-up">
      <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm space-y-6">
        {/* Header summary */}
        <div className="flex items-center gap-4 border-b border-gray-50 pb-6">
          <div className="p-4 bg-primary-50 rounded-2xl text-primary-600">
            <User className="h-10 w-10" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800" id="profile-user-name">{user.name}</h1>
            <span className="inline-block text-[10px] font-extrabold uppercase bg-gray-100 text-gray-500 px-2 py-0.5 rounded mt-1">
              Role: {user.role}
            </span>
          </div>
        </div>

        {/* Info Grid */}
        <div className="space-y-4 text-sm font-semibold">
          <div className="flex items-center gap-3 text-gray-600">
            <Mail className="h-5 w-5 text-gray-400 shrink-0" />
            <div>
              <span className="block text-[10px] text-gray-400 uppercase font-bold">Email Address</span>
              <span id="profile-user-email">{user.email}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-600">
            <Shield className="h-5 w-5 text-gray-400 shrink-0" />
            <div>
              <span className="block text-[10px] text-gray-400 uppercase font-bold">Account Privilege</span>
              <span>{user.role === 'admin' ? 'Administrator' : 'Standard Adopter User'}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-600">
            <Calendar className="h-5 w-5 text-gray-400 shrink-0" />
            <div>
              <span className="block text-[10px] text-gray-400 uppercase font-bold">Member Since</span>
              <span>
                {new Date(user.createdAt || Date.now()).toLocaleDateString(undefined, {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
