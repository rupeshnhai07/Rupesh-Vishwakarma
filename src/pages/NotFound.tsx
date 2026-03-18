import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export const NotFound = () => (
  <div className="py-32 text-center dark:bg-gray-950 min-h-[60vh] flex flex-col items-center justify-center transition-colors duration-300">
    <div className="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/30 rounded-3xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mx-auto mb-8">
      <Home size={40} />
    </div>
    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Page Not Found</h1>
    <p className="text-gray-600 dark:text-gray-400 mb-10">The page you are looking for doesn't exist or has been moved.</p>
    <Link to="/" className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 dark:shadow-none">
      <ArrowLeft size={18} className="mr-2" /> Back to Home
    </Link>
  </div>
);
