import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import Loader from '../../components/Loader';
import ManagePets from './ManagePets';
import ManageApplications from './ManageApplications';
import ManageResources from './ManageResources';
import { PawPrint, FileText, CheckCircle, Clock } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalPets: 0, pendingApps: 0, adoptedPets: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pets'); // 'pets', 'applications', 'resources'

  const fetchStats = async () => {
    try {
      const [petsRes, appsRes] = await Promise.all([
        api.get('/pets?limit=1000&status=all'),
        api.get('/applications'),
      ]);

      if (petsRes.data.success && appsRes.data.success) {
        const pets = petsRes.data.data;
        const apps = appsRes.data.data;

        setStats({
          totalPets: pets.length,
          pendingApps: apps.filter((app) => app.status === 'pending').length,
          adoptedPets: pets.filter((pet) => pet.status === 'adopted').length,
        });
      }
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [activeTab]);

  if (loading) {
    return (
      <div className="py-24">
        <Loader />
      </div>
    );
  }

  const tabClass = (tabId) =>
    `pb-4 px-2 font-bold text-sm border-b-2 transition ${
      activeTab === tabId
        ? 'border-primary-600 text-primary-600'
        : 'border-transparent text-gray-500 hover:text-primary-600 hover:border-gray-200'
    }`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in-up">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Admin Management Dashboard</h1>
        <p className="text-gray-400 mt-1 text-sm">Oversee listings, review applications, and publish care articles.</p>
      </div>

      {/* Stats Board */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Total Pets */}
        <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm flex items-center gap-4">
          <div className="p-4 bg-primary-50 rounded-2xl text-primary-600">
            <PawPrint className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-[10px] uppercase text-gray-400 font-bold tracking-wider">Total Catalog Pets</span>
            <span className="text-2xl font-extrabold text-gray-800" id="stats-total-pets">{stats.totalPets}</span>
          </div>
        </div>

        {/* Pending Applications */}
        <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm flex items-center gap-4">
          <div className="p-4 bg-amber-50 rounded-2xl text-amber-600">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-[10px] uppercase text-gray-400 font-bold tracking-wider">Pending Adoptions</span>
            <span className="text-2xl font-extrabold text-gray-800" id="stats-pending-apps">{stats.pendingApps}</span>
          </div>
        </div>

        {/* Adopted Pets */}
        <div className="bg-white border border-gray-100 p-6 rounded-3xl shadow-sm flex items-center gap-4">
          <div className="p-4 bg-green-50 rounded-2xl text-green-600">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-[10px] uppercase text-gray-400 font-bold tracking-wider">Adopted Members</span>
            <span className="text-2xl font-extrabold text-gray-800" id="stats-adopted-pets">{stats.adoptedPets}</span>
          </div>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="border-b border-gray-150">
        <div className="flex gap-8">
          <button onClick={() => setActiveTab('pets')} className={tabClass('pets')} id="tab-manage-pets">
            Manage Pets
          </button>
          <button onClick={() => setActiveTab('applications')} className={tabClass('applications')} id="tab-manage-applications">
            Manage Applications
          </button>
          <button onClick={() => setActiveTab('resources')} className={tabClass('resources')} id="tab-manage-resources">
            Manage Resources
          </button>
        </div>
      </div>

      {/* Tab Panels */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
        {activeTab === 'pets' && <ManagePets onMutation={fetchStats} />}
        {activeTab === 'applications' && <ManageApplications onMutation={fetchStats} />}
        {activeTab === 'resources' && <ManageResources onMutation={fetchStats} />}
      </div>
    </div>
  );
};

export default AdminDashboard;
