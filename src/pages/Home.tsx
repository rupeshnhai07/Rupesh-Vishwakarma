import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, ArrowRight, Star, TrendingUp, 
  Calculator, FileText, Landmark, Award, Sprout, 
  Users, CheckCircle, Clock, ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DAILY_TOOLS, DOCUMENT_TOOLS, GOVT_SERVICES, CERTIFICATES, SCHEMES } from '../data';

export const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const allItems = useMemo(() => [
    ...DAILY_TOOLS.map(t => ({ ...t, type: 'tool' })),
    ...DOCUMENT_TOOLS.map(t => ({ ...t, type: 'tool' })),
    ...GOVT_SERVICES.map(s => ({ ...s, type: 'govt-service' })),
    ...CERTIFICATES.map(c => ({ ...c, type: 'certificate' })),
    ...SCHEMES.map(s => ({ ...s, type: 'scheme' })),
  ], []);

  const filteredResults = useMemo(() => {
    if (!searchQuery) return [];
    return allItems.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 6);
  }, [searchQuery, allItems]);

  const stats = [
    { label: 'Daily Tools', value: '50+', icon: Calculator },
    { label: 'Govt Forms', value: '100+', icon: FileText },
    { label: 'Certificates', value: '30+', icon: Award },
    { label: 'Schemes', value: '200+', icon: Sprout },
  ];

  const quickAccess = [
    { title: 'Aadhaar Card', icon: 'Fingerprint', path: '/govt-services/aadhaar', color: 'bg-blue-50 text-blue-600' },
    { title: 'PAN Card', icon: 'CreditCard', path: '/govt-services/pan', color: 'bg-orange-50 text-orange-600' },
    { title: 'Voter ID', icon: 'UserCheck', path: '/govt-services/voter-id', color: 'bg-green-50 text-green-600' },
    { title: 'Driving Licence', icon: 'Truck', path: '/govt-services/driving-license', color: 'bg-purple-50 text-purple-600' },
    { title: 'Passport', icon: 'Globe', path: '/govt-services/passport', color: 'bg-indigo-50 text-indigo-600' },
    { title: 'Ration Card', icon: 'ShoppingBag', path: '/govt-services/ration-card', color: 'bg-red-50 text-red-600' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-indigo-50/50 to-white dark:from-indigo-950/20 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 mb-6">
              <Star size={12} className="mr-1" /> All-in-one Indian Utility Platform
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-8">
              Every Tool & Service <br />
              <span className="text-indigo-600 dark:text-indigo-400">For Every Indian.</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
              Access government forms, certificates, schemes, and daily online tools from one professional and secure platform.
            </p>

            {/* Smart Search */}
            <div className="relative max-w-2xl mx-auto">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors" size={24} />
                <input
                  type="text"
                  placeholder="Search for Aadhaar, PAN, EMI Calculator, etc..."
                  className="w-full pl-14 pr-4 py-5 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent outline-none text-lg transition-all text-gray-900 dark:text-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Search Suggestions */}
              <AnimatePresence>
                {searchQuery && filteredResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden z-50"
                  >
                    {filteredResults.map((item: any) => (
                      <Link
                        key={item.id}
                        to={item.type === 'tool' ? `/tool-info/${item.id}` : (item.path || `/${item.type}s/${item.id}`)}
                        className="flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-b border-gray-50 dark:border-gray-800 last:border-0"
                      >
                        <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center text-indigo-600 dark:text-indigo-400 mr-4">
                          <Landmark size={20} />
                        </div>
                        <div className="text-left">
                          <h4 className="font-bold text-gray-900 dark:text-white text-sm">{item.title}</h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">{item.description}</p>
                        </div>
                        <ArrowRight size={16} className="ml-auto text-gray-300 dark:text-gray-600" />
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 -left-20 w-64 h-64 bg-indigo-200/20 dark:bg-indigo-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-200/20 dark:bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white dark:bg-gray-950 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                  <stat.icon size={24} />
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="py-24 bg-gray-50/50 dark:bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Popular Services</h2>
              <p className="text-gray-600 dark:text-gray-400">Quick access to most requested government documents.</p>
            </div>
            <Link to="/govt-services" className="text-indigo-600 dark:text-indigo-400 font-bold flex items-center hover:underline">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {quickAccess.map((item, idx) => (
              <Link
                key={idx}
                to={item.path}
                className="group bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all text-center"
              >
                <div className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${item.color.replace('bg-', 'dark:bg-opacity-20 bg-')}`}>
                  <Landmark size={28} />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white text-sm">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Daily Tools Preview */}
            <div className="bg-indigo-600 dark:bg-indigo-700 rounded-3xl p-12 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-6">Daily Online Tools</h3>
                <p className="text-indigo-100 mb-10 text-lg leading-relaxed">
                  From calculators to text tools, we have everything you need for your daily digital tasks.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {DAILY_TOOLS.slice(0, 4).map(tool => (
                    <Link 
                      key={tool.id} 
                      to={`/tool-info/${tool.id}`}
                      className="bg-white/10 backdrop-blur-md p-4 rounded-xl flex items-center justify-between group/tool hover:bg-white/20 transition-all"
                    >
                      <div className="flex items-center space-x-3">
                        <Calculator size={20} className="text-indigo-200" />
                        <span className="text-sm font-medium">{tool.title}</span>
                      </div>
                      <ArrowRight size={16} className="text-indigo-200 opacity-0 group-hover/tool:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
                <Link to="/daily-tools" className="inline-flex items-center px-6 py-3 bg-white text-indigo-600 dark:text-indigo-700 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
                  Explore All Tools <ArrowRight size={18} className="ml-2" />
                </Link>
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
            </div>

            {/* Document Tools Preview */}
            <div className="bg-emerald-600 dark:bg-emerald-700 rounded-3xl p-12 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-6">Document Utilities</h3>
                <p className="text-emerald-100 mb-10 text-lg leading-relaxed">
                  Convert, compress, and edit your documents with our professional suite of tools.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {DOCUMENT_TOOLS.slice(0, 4).map(tool => (
                    <Link 
                      key={tool.id} 
                      to={`/tool-info/${tool.id}`}
                      className="bg-white/10 backdrop-blur-md p-4 rounded-xl flex items-center justify-between group/tool hover:bg-white/20 transition-all"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText size={20} className="text-emerald-200" />
                        <span className="text-sm font-medium">{tool.title}</span>
                      </div>
                      <ArrowRight size={16} className="text-emerald-200 opacity-0 group-hover/tool:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
                <Link to="/document-tools" className="inline-flex items-center px-6 py-3 bg-white text-emerald-600 dark:text-emerald-700 rounded-xl font-bold hover:bg-emerald-50 transition-colors">
                  Explore Document Tools <ArrowRight size={18} className="ml-2" />
                </Link>
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-24 bg-gray-50/50 dark:bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-12">
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center text-orange-600 dark:text-orange-400 mr-4">
              <TrendingUp size={24} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Trending Schemes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SCHEMES.map(scheme => (
              <Link key={scheme.id} to={`/schemes/${scheme.id}`} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all group">
                <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                  <Sprout size={24} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{scheme.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">{scheme.description}</p>
                <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                  Learn More <ArrowRight size={16} className="ml-2" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Why Trust India Utility Hub?</h2>
            <p className="text-gray-600 dark:text-gray-400">We provide a secure and reliable platform for all your essential needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-6">
                <ShieldCheck size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Secure & Private</h4>
              <p className="text-gray-600 dark:text-gray-400">Your data is encrypted and never shared with third parties without consent.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-50 dark:bg-green-900/30 rounded-2xl flex items-center justify-center text-green-600 dark:text-green-400 mx-auto mb-6">
                <CheckCircle size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Official Links</h4>
              <p className="text-gray-600 dark:text-gray-400">We only provide verified links to official government portals and services.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-50 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center text-purple-600 dark:text-purple-400 mx-auto mb-6">
                <Clock size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Fast & Reliable</h4>
              <p className="text-gray-600 dark:text-gray-400">Optimized for speed so you can complete your tasks without any lag.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
