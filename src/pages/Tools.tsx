import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useContent, DynamicContent } from '../services/dataService';

const ToolCard = ({ tool }: { tool: DynamicContent }) => (
  <div
    className="group bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col h-full"
  >
    <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
      <Star size={28} />
    </div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{tool.title}</h3>
    <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed flex-grow">{tool.description}</p>
    <div className="space-y-3 mt-auto">
      <Link
        to={`/tool-info/${tool.id}`}
        className="flex items-center justify-center w-full py-3 bg-gray-50 dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 font-bold text-sm rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
      >
        View Details <ArrowRight size={16} className="ml-2" />
      </Link>
      <Link
        to={tool.path || '#'}
        className="flex items-center justify-center w-full py-3 bg-indigo-600 dark:bg-indigo-700 text-white font-bold text-sm rounded-xl hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-100 dark:shadow-none"
      >
        Use Tool <ArrowRight size={16} className="ml-2" />
      </Link>
    </div>
  </div>
);

export const DailyTools = () => {
  const [tools, setTools] = useState<DynamicContent[]>([]);

  useEffect(() => {
    return useContent('tool', (allTools) => {
      setTools(allTools.filter(t => t.category === 'daily'));
    });
  }, []);

  return (
    <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">Daily Online Tools</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            A collection of essential utilities for your everyday digital needs. Fast, free, and secure.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </div>
  );
};

export const DocumentTools = () => {
  const [tools, setTools] = useState<DynamicContent[]>([]);

  useEffect(() => {
    return useContent('tool', (allTools) => {
      setTools(allTools.filter(t => t.category === 'document'));
    });
  }, []);

  return (
    <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">Document Utilities</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            Professional tools to handle your documents. Convert, compress, and edit with ease.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </div>
    </div>
  );
};
