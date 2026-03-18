import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, Edit2, Trash2, Search, Filter, 
  Save, X, Landmark, Award, Sprout, 
  FileText, Calculator, ExternalLink, Info,
  AlertTriangle, CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { 
  useAllContent, 
  DynamicContent, 
  ContentType, 
  addContent, 
  updateContent, 
  deleteContent 
} from '../services/dataService';
import { IconComponent } from './Services';

export const Admin = () => {
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState<DynamicContent[]>([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<ContentType | 'all'>('all');
  
  // Form state
  const [isEditing, setIsEditing] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<DynamicContent> | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        const userRef = doc(db, 'users', authUser.uid);
        const userSnap = await getDoc(userRef);
        const userData = userSnap.exists() ? userSnap.data() : {};
        
        if (userData.role === 'admin') {
          setIsAdmin(true);
          setUser(authUser);
        } else {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isAdmin) {
      return useAllContent(setContent);
    }
  }, [isAdmin]);

  const filteredContent = content.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || 
                         item.description.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleEdit = (item: DynamicContent) => {
    setEditingItem(item);
    setIsEditing(true);
  };

  const handleAddNew = () => {
    setEditingItem({
      title: '',
      description: '',
      category: '',
      icon: 'Landmark',
      type: 'service',
      link: '',
      path: '',
      requirements: [],
      benefits: [],
      steps: [],
      eligibility: ''
    });
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteContent(id);
        setMessage({ type: 'success', text: 'Item deleted successfully' });
      } catch (error) {
        setMessage({ type: 'error', text: 'Failed to delete item' });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    setFormLoading(true);
    try {
      if ('id' in editingItem && editingItem.id) {
        await updateContent(editingItem.id, editingItem);
        setMessage({ type: 'success', text: 'Item updated successfully' });
      } else {
        await addContent(editingItem as Omit<DynamicContent, 'id'>);
        setMessage({ type: 'success', text: 'Item added successfully' });
      }
      setIsEditing(false);
      setEditingItem(null);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to save item' });
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) return <div className="py-20 text-center dark:text-white">Verifying admin access...</div>;
  if (!isAdmin) return (
    <div className="py-20 text-center dark:text-white">
      <AlertTriangle size={48} className="mx-auto mb-4 text-red-500" />
      <h2 className="text-2xl font-bold">Access Denied</h2>
      <p className="text-gray-500">You do not have permission to view this page.</p>
    </div>
  );

  return (
    <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">Content Management</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage services, tools, schemes, and certificates.</p>
          </div>
          <button 
            onClick={handleAddNew}
            className="mt-4 md:mt-0 flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
          >
            <Plus size={20} className="mr-2" /> Add New Content
          </button>
        </div>

        {message && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-8 p-4 rounded-xl flex items-center ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}
          >
            {message.type === 'success' ? <CheckCircle size={20} className="mr-2" /> : <AlertTriangle size={20} className="mr-2" />}
            {message.text}
            <button onClick={() => setMessage(null)} className="ml-auto"><X size={16} /></button>
          </motion.div>
        )}

        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search content..."
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0">
            <Filter size={20} className="text-gray-400 mr-2" />
            {['all', 'service', 'scheme', 'certificate', 'tool', 'form'].map(type => (
              <button
                key={type}
                onClick={() => setTypeFilter(type as any)}
                className={`px-4 py-2 rounded-lg text-sm font-bold capitalize transition-all ${typeFilter === type ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-gray-800'}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Item</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {filteredContent.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center text-indigo-600 dark:text-indigo-400 mr-4">
                          <IconComponent name={item.icon} size={20} />
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 dark:text-white">{item.title}</div>
                          <div className="text-xs text-gray-500 line-clamp-1">{item.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded text-[10px] font-bold uppercase tracking-wider">
                        {item.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{item.category}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Link 
                          to={item.type === 'tool' ? `/tool-info/${item.id}` : `/${item.type}s/${item.id}`}
                          className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                          title="View on site"
                        >
                          <ExternalLink size={18} />
                        </Link>
                        <button 
                          onClick={() => handleEdit(item)}
                          className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredContent.length === 0 && (
            <div className="py-20 text-center text-gray-500">No content found matching your criteria.</div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {editingItem?.id ? 'Edit Content' : 'Add New Content'}
                </h3>
                <button onClick={() => setIsEditing(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Title</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                      value={editingItem?.title || ''}
                      onChange={e => setEditingItem({...editingItem!, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Type</label>
                    <select 
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                      value={editingItem?.type || 'service'}
                      onChange={e => setEditingItem({...editingItem!, type: e.target.value as ContentType})}
                    >
                      <option value="service">Service</option>
                      <option value="scheme">Scheme</option>
                      <option value="certificate">Certificate</option>
                      <option value="tool">Tool</option>
                      <option value="form">Form</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Category</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                      value={editingItem?.category || ''}
                      onChange={e => setEditingItem({...editingItem!, category: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Icon Name (Lucide)</label>
                    <div className="flex items-center space-x-4">
                      <input 
                        type="text" 
                        className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                        value={editingItem?.icon || 'Landmark'}
                        onChange={e => setEditingItem({...editingItem!, icon: e.target.value})}
                      />
                      <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                        <IconComponent name={editingItem?.icon || 'Landmark'} size={24} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Description</label>
                  <textarea 
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                    value={editingItem?.description || ''}
                    onChange={e => setEditingItem({...editingItem!, description: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">External Link</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                      value={editingItem?.link || ''}
                      onChange={e => setEditingItem({...editingItem!, link: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Internal Path (for tools)</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                      value={editingItem?.path || ''}
                      onChange={e => setEditingItem({...editingItem!, path: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Eligibility</label>
                  <textarea 
                    rows={2}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                    value={editingItem?.eligibility || ''}
                    onChange={e => setEditingItem({...editingItem!, eligibility: e.target.value})}
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Requirements (one per line)</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                    placeholder="Document 1\nDocument 2..."
                    value={editingItem?.requirements?.join('\n') || ''}
                    onChange={e => setEditingItem({...editingItem!, requirements: e.target.value.split('\n').filter(s => s.trim())})}
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Benefits (one per line)</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                    placeholder="Benefit 1\nBenefit 2..."
                    value={editingItem?.benefits?.join('\n') || ''}
                    onChange={e => setEditingItem({...editingItem!, benefits: e.target.value.split('\n').filter(s => s.trim())})}
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Steps (one per line)</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                    placeholder="Step 1\nStep 2..."
                    value={editingItem?.steps?.join('\n') || ''}
                    onChange={e => setEditingItem({...editingItem!, steps: e.target.value.split('\n').filter(s => s.trim())})}
                  />
                </div>
              </form>

              <div className="p-6 border-t border-gray-100 dark:border-gray-800 flex items-center justify-end space-x-4">
                <button 
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-3 text-gray-600 dark:text-gray-400 font-bold hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={formLoading}
                  className="flex items-center px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-none disabled:opacity-50"
                >
                  {formLoading ? 'Saving...' : <><Save size={18} className="mr-2" /> Save Changes</>}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
