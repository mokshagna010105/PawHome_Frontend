import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import Loader from '../../components/Loader';
import Toast from '../../components/Toast';
import { Plus, Edit2, Trash2, X, Upload } from 'lucide-react';

const ManageResources = ({ onMutation }) => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    category: 'nutrition',
    content: '',
    coverImage: '',
  });

  const [toast, setToast] = useState({ message: '', type: 'info' });

  const fetchResources = async () => {
    try {
      const res = await api.get('/resources');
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
  }, []);

  const handleEditClick = (article) => {
    setEditingId(article._id);
    setFormData({
      title: article.title,
      category: article.category,
      content: article.content,
      coverImage: article.coverImage,
    });
    setShowForm(true);
  };

  const handleCreateClick = () => {
    setEditingId(null);
    setFormData({
      title: '',
      category: 'nutrition',
      content: '',
      coverImage: '',
    });
    setShowForm(true);
  };

  const handleDeleteClick = async (articleId) => {
    if (window.confirm('Are you sure you want to delete this care resource article?')) {
      try {
        const res = await api.delete(`/resources/${articleId}`);
        if (res.data.success) {
          setToast({ message: 'Article deleted successfully', type: 'success' });
          fetchResources();
          if (onMutation) onMutation();
        }
      } catch (err) {
        setToast({ message: 'Failed to delete article', type: 'error' });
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
          coverImage: res.data.url,
        }));
        setToast({ message: 'Cover image uploaded successfully!', type: 'success' });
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) {
      setToast({ message: 'Please fill in all required fields', type: 'warning' });
      return;
    }

    try {
      let res;
      if (editingId) {
        res = await api.put(`/resources/${editingId}`, formData);
      } else {
        res = await api.post('/resources', formData);
      }

      if (res.data.success) {
        setToast({
          message: editingId ? 'Article updated successfully!' : 'New article published successfully!',
          type: 'success',
        });
        setShowForm(false);
        fetchResources();
        if (onMutation) onMutation();
      }
    } catch (err) {
      setToast({
        message: err.response?.data?.error || 'Failed to submit article form',
        type: 'error',
      });
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      {/* Header controls */}
      <div className="flex justify-between items-center pb-4 border-b border-gray-50">
        <h2 className="text-xl font-bold text-gray-800">Manage Care Guides</h2>
        <button
          onClick={handleCreateClick}
          className="flex items-center gap-1 bg-primary-600 hover:bg-primary-700 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-sm transition"
          id="btn-add-resource"
        >
          <Plus className="h-4 w-4" />
          <span>Write Article</span>
        </button>
      </div>

      {/* Article Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 space-y-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-gray-400 hover:text-gray-700 transition"
              id="btn-close-resource-form"
            >
              <X className="h-6 w-6" />
            </button>

            <h3 className="text-xl font-bold text-gray-800">
              {editingId ? 'Edit Care Guide' : 'Publish Care Guide'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold text-gray-600">
              <div className="space-y-1">
                <label className="text-gray-500">Article Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tips for Litter Box Training"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-gray-50/50"
                  id="form-resource-title"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-500">Category Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-white"
                >
                  <option value="nutrition">Nutrition</option>
                  <option value="health">Health</option>
                  <option value="training">Training</option>
                  <option value="grooming">Grooming</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-gray-500">Article Content *</label>
                <textarea
                  rows={6}
                  required
                  placeholder="Write the guide content here..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-gray-50/50 resize-none font-normal leading-relaxed text-gray-700"
                />
              </div>

              {/* Cover Image Upload / Input */}
              <div className="space-y-3">
                <span className="block text-gray-500">Cover Photo</span>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* File upload */}
                  <label className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 hover:border-primary-400 p-4 rounded-xl cursor-pointer bg-gray-50/50 hover:bg-primary-50/10 transition">
                    <Upload className="h-5 w-5 text-gray-400 mb-1" />
                    <span className="text-[10px] text-gray-500">{uploading ? 'Uploading...' : 'Upload Cover File'}</span>
                    <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*" disabled={uploading} />
                  </label>

                  {/* URL Text input */}
                  <div className="flex-1 flex flex-col justify-end">
                    <label className="text-[10px] text-gray-400 mb-1">Or Cover Image URL</label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={formData.coverImage}
                      onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500 text-xs bg-gray-50/50"
                    />
                  </div>
                </div>

                {formData.coverImage && (
                  <div className="relative w-32 h-18 rounded-lg overflow-hidden border border-gray-150 group">
                    <img src={formData.coverImage} alt="cover-thumb" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, coverImage: '' })}
                      className="absolute inset-0 bg-red-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-2xl shadow transition text-sm"
                  id="form-resource-submit"
                >
                  {editingId ? 'Save Changes' : 'Publish Guide'}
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

      {/* Articles Table List */}
      {resources.length === 0 ? (
        <div className="text-center py-12 text-gray-400">No articles in database. Add some guides!</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Article Details</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Author</th>
                <th className="py-3 px-4">Published Date</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 font-semibold text-gray-700">
              {resources.map((article) => (
                <tr key={article._id} className="hover:bg-gray-50/50 transition">
                  <td className="py-4 px-4 flex items-center gap-3">
                    <img
                      src={article.coverImage || 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=100'}
                      alt={article.title}
                      className="w-12 h-8 rounded-lg object-cover bg-gray-50 shrink-0"
                    />
                    <span className="font-bold text-gray-800 text-sm line-clamp-1 max-w-[200px]" title={article.title}>
                      {article.title}
                    </span>
                  </td>
                  <td className="py-4 px-4 capitalize">{article.category}</td>
                  <td className="py-4 px-4">{article.author?.name || 'Deleted Admin'}</td>
                  <td className="py-4 px-4">
                    {new Date(article.createdAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => handleEditClick(article)}
                        className="p-2 hover:bg-primary-50 rounded-lg text-primary-600 transition"
                        title="Edit Article"
                        id={`btn-edit-resource-${article._id}`}
                      >
                        <Edit2 className="h-4.5 w-4.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(article._id)}
                        className="p-2 hover:bg-red-50 rounded-lg text-red-600 transition"
                        title="Delete Article"
                        id={`btn-delete-resource-${article._id}`}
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

export default ManageResources;
