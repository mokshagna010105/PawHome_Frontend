import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import Loader from '../../components/Loader';
import Toast from '../../components/Toast';
import { Plus, Edit2, Trash2, Eye, X, Upload } from 'lucide-react';

const ManagePets = ({ onMutation }) => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    species: 'dog',
    breed: '',
    age: '',
    gender: 'Male',
    size: 'Medium',
    description: '',
    images: [],
    healthCare: {
      vaccinated: false,
      neutered: false,
      medicalNotes: '',
    },
    status: 'available',
    location: '',
  });

  const [imageUrlInput, setImageUrlInput] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'info' });

  const fetchPets = async () => {
    try {
      const res = await api.get('/pets?limit=1000&status=all');
      if (res.data.success) {
        setPets(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching pets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPets();
  }, []);

  const handleEditClick = (pet) => {
    setEditingId(pet._id);
    setFormData({
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      age: pet.age,
      gender: pet.gender,
      size: pet.size,
      description: pet.description,
      images: pet.images || [],
      healthCare: {
        vaccinated: pet.healthCare?.vaccinated || false,
        neutered: pet.healthCare?.neutered || false,
        medicalNotes: pet.healthCare?.medicalNotes || '',
      },
      status: pet.status,
      location: pet.location,
    });
    setShowForm(true);
  };

  const handleCreateClick = () => {
    setEditingId(null);
    setFormData({
      name: '',
      species: 'dog',
      breed: '',
      age: '',
      gender: 'Male',
      size: 'Medium',
      description: '',
      images: [],
      healthCare: {
        vaccinated: false,
        neutered: false,
        medicalNotes: '',
      },
      status: 'available',
      location: '',
    });
    setImageUrlInput('');
    setShowForm(true);
  };

  const handleDeleteClick = async (petId) => {
    if (window.confirm('Are you sure you want to delete this pet listing?')) {
      try {
        const res = await api.delete(`/pets/${petId}`);
        if (res.data.success) {
          setToast({ message: 'Pet deleted successfully', type: 'success' });
          fetchPets();
          if (onMutation) onMutation();
        }
      } catch (err) {
        setToast({ message: 'Failed to delete pet', type: 'error' });
      }
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append('image', file);

    setUploading(true);
    try {
      const res = await api.post('/upload', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (res.data.success) {
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, res.data.url],
        }));
        setToast({ message: 'Image uploaded successfully!', type: 'success' });
      }
    } catch (err) {
      setToast({
        message: err.response?.data?.error || 'File upload failed',
        type: 'error',
      });
    } finally {
      setUploading(false);
    }
  };

  const handleAddImageUrl = () => {
    if (imageUrlInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, imageUrlInput.trim()],
      }));
      setImageUrlInput('');
    }
  };

  const handleRemoveImage = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== indexToRemove),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.breed || !formData.age || !formData.location) {
      setToast({ message: 'Please fill in all required fields', type: 'warning' });
      return;
    }

    try {
      let res;
      if (editingId) {
        res = await api.put(`/pets/${editingId}`, formData);
      } else {
        res = await api.post('/pets', formData);
      }

      if (res.data.success) {
        setToast({
          message: editingId ? 'Pet updated successfully!' : 'New pet added successfully!',
          type: 'success',
        });
        setShowForm(false);
        fetchPets();
        if (onMutation) onMutation();
      }
    } catch (err) {
      setToast({
        message: err.response?.data?.error || 'Failed to submit pet form',
        type: 'error',
      });
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      {/* Top Banner Controls */}
      <div className="flex justify-between items-center pb-4 border-b border-gray-50">
        <h2 className="text-xl font-bold text-gray-800">Manage Pet Listings</h2>
        <button
          onClick={handleCreateClick}
          className="flex items-center gap-1 bg-primary-600 hover:bg-primary-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-sm transition"
          id="btn-add-pet"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Pet</span>
        </button>
      </div>

      {/* Pet Forms Modal Drawers */}
      {showForm && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-gray-400 hover:text-gray-700 transition"
              id="btn-close-form"
            >
              <X className="h-6 w-6" />
            </button>

            <h3 className="text-xl font-bold text-gray-800">
              {editingId ? 'Edit Pet Profile' : 'Add Adoptable Pet Listing'}
            </h3>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold text-gray-600">
              <div className="space-y-1">
                <label className="text-gray-500">Pet Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-gray-50/50"
                  id="form-pet-name"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-500">Species *</label>
                <select
                  value={formData.species}
                  onChange={(e) => setFormData({ ...formData, species: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-white"
                >
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="bird">Bird</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-gray-500">Breed *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Beagle"
                  value={formData.breed}
                  onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-gray-50/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-500">Age *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2 Years, 6 Months"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-gray-50/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-500">Gender *</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-white"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Unknown">Unknown</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-gray-500">Size *</label>
                <select
                  value={formData.size}
                  onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-white"
                >
                  <option value="Small">Small</option>
                  <option value="Medium">Medium</option>
                  <option value="Large">Large</option>
                  <option value="Extra Large">Extra Large</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-gray-500">Location (City, State) *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Austin, TX"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-gray-50/50"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-500">Adoption Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-white"
                >
                  <option value="available">Available</option>
                  <option value="pending">Pending</option>
                  <option value="adopted">Adopted</option>
                </select>
              </div>

              {/* Health check checkboxes */}
              <div className="md:col-span-2 grid grid-cols-2 gap-4 py-2 border-y border-gray-50">
                <label className="flex items-center gap-2 cursor-pointer text-gray-700 select-none">
                  <input
                    type="checkbox"
                    checked={formData.healthCare.vaccinated}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        healthCare: { ...formData.healthCare, vaccinated: e.target.checked },
                      })
                    }
                    className="rounded text-primary-600 focus:ring-primary-500 h-4.5 w-4.5"
                  />
                  <span>Vaccinated</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-gray-700 select-none">
                  <input
                    type="checkbox"
                    checked={formData.healthCare.neutered}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        healthCare: { ...formData.healthCare, neutered: e.target.checked },
                      })
                    }
                    className="rounded text-primary-600 focus:ring-primary-500 h-4.5 w-4.5"
                  />
                  <span>Neutered / Spayed</span>
                </label>
              </div>

              <div className="md:col-span-2 space-y-1">
                <label className="text-gray-500">Medical Notes</label>
                <input
                  type="text"
                  placeholder="e.g. Up to date on shots, mild diet allergy..."
                  value={formData.healthCare.medicalNotes}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      healthCare: { ...formData.healthCare, medicalNotes: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-gray-50/50"
                />
              </div>

              <div className="md:col-span-2 space-y-1">
                <label className="text-gray-500">Description / Biography *</label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-gray-50/50 resize-none"
                />
              </div>

              {/* Photo upload / links */}
              <div className="md:col-span-2 space-y-3">
                <span className="block text-gray-500">Images</span>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* File Upload Input */}
                  <label className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 hover:border-primary-400 p-4 rounded-xl cursor-pointer bg-gray-50/50 hover:bg-primary-50/10 transition">
                    <Upload className="h-5 w-5 text-gray-400 mb-1" />
                    <span className="text-[10px] text-gray-500">{uploading ? 'Uploading...' : 'Upload Image File'}</span>
                    <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*" disabled={uploading} />
                  </label>

                  {/* URL Text Input */}
                  <div className="flex-1 flex gap-2 items-end">
                    <div className="flex-1 space-y-1">
                      <label className="text-[10px] text-gray-400">Or Paste Image URL</label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={imageUrlInput}
                        onChange={(e) => setImageUrlInput(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 text-xs bg-gray-50/50"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 px-3 rounded-xl transition text-xs"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Thumbnails of added photos */}
                {formData.images.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {formData.images.map((url, i) => (
                      <div key={i} className="relative w-16 h-12 rounded-lg overflow-hidden border border-gray-150 group">
                        <img src={url} alt="pet-thumb" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(i)}
                          className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="md:col-span-2 pt-4 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-2xl shadow transition text-sm"
                  id="form-pet-submit"
                >
                  {editingId ? 'Save Changes' : 'Publish Listing'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-bold py-3 rounded-2xl transition text-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Listings Table List */}
      {pets.length === 0 ? (
        <div className="text-center py-12 text-gray-400">No pets in database. Add some adoptable pets!</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Pet Details</th>
                <th className="py-3 px-4">Species</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 font-semibold text-gray-700">
              {pets.map((pet) => (
                <tr key={pet._id} className="hover:bg-gray-50/50 transition">
                  <td className="py-4 px-4 flex items-center gap-3">
                    <img
                      src={pet.images[0] || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=100'}
                      alt={pet.name}
                      className="w-12 h-10 rounded-lg object-cover bg-gray-50 shrink-0"
                    />
                    <div>
                      <span className="block font-bold text-gray-800 text-sm">{pet.name}</span>
                      <span className="text-[10px] text-gray-400">{pet.breed} &bull; {pet.age}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 capitalize">{pet.species}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${
                        pet.status === 'available'
                          ? 'bg-green-50 text-green-700 border-green-150'
                          : pet.status === 'pending'
                          ? 'bg-amber-50 text-amber-700 border-amber-150'
                          : 'bg-blue-50 text-blue-700 border-blue-150'
                      }`}
                    >
                      {pet.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">{pet.location}</td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <a
                        href={`/pets/${pet._id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition"
                        title="Preview Public Page"
                      >
                        <Eye className="h-4.5 w-4.5" />
                      </a>
                      <button
                        onClick={() => handleEditClick(pet)}
                        className="p-2 hover:bg-primary-50 rounded-lg text-primary-600 transition"
                        title="Edit Pet"
                        id={`btn-edit-pet-${pet._id}`}
                      >
                        <Edit2 className="h-4.5 w-4.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(pet._id)}
                        className="p-2 hover:bg-red-50 rounded-lg text-red-600 transition"
                        title="Delete Pet"
                        id={`btn-delete-pet-${pet._id}`}
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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

export default ManagePets;
