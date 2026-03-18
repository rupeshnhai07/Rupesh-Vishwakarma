import React, { useState, useEffect } from 'react';
import { Search, FileText, Download, ExternalLink, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { useContent, DynamicContent } from '../services/dataService';

const CATEGORIES = ['All', 'Identity', 'Transport', 'Life Events', 'Finance', 'Social', 'Food', 'Education'];

export const FormsDirectory = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [forms, setForms] = useState<DynamicContent[]>([]);

  useEffect(() => {
    return useContent('form', setForms);
  }, []);

  const filteredForms = forms.filter(form => {
    const matchesSearch = form.title?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || form.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">Forms Directory</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            Download and access over 100+ government forms categorized for your convenience.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for forms (e.g. Aadhaar, PAN)..."
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-4 overflow-x-auto pb-2 lg:pb-0">
            <Filter size={20} className="text-gray-400 shrink-0" />
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${category === cat ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 dark:shadow-none' : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredForms.map(form => (
            <div key={form.id} className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 flex items-center justify-between group hover:shadow-xl transition-all">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                  <FileText size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">{form.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{form.category}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <a
                  href={form.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  title="Download Form"
                >
                  <Download size={18} />
                </a>
                <a
                  href={form.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  title="Apply Online"
                >
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredForms.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-50 dark:bg-gray-900 rounded-3xl flex items-center justify-center text-gray-300 dark:text-gray-700 mx-auto mb-6">
              <Search size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No forms found</h3>
            <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or category filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};
