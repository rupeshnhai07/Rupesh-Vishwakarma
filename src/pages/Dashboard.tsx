import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, Bookmark, Clock, Settings, 
  User, Mail, Calendar, LogOut, ArrowRight,
  Calculator, FileText, Landmark, Sprout
} from 'lucide-react';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, query, where, getDocs, orderBy, limit, doc, getDoc } from 'firebase/firestore';
import { GoogleAd, InterstitialAd } from '../components/Ads';
import { seedInitialData } from '../services/dataService';
import { RefreshCw } from 'lucide-react';

export const Dashboard = () => {
  const [user, setUser] = useState<any>(null);
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [syncing, setSyncing] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    try {
      await seedInitialData();
      alert('Content synced successfully!');
    } catch (error) {
      console.error('Sync error:', error);
      alert('Failed to sync content. Check console for details.');
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        // Fetch user doc to get role
        const userRef = doc(db, 'users', authUser.uid);
        const userSnap = await getDoc(userRef);
        const userData = userSnap.exists() ? userSnap.data() : {};
        
        setUser({ ...authUser, ...userData });
        
        // Fetch bookmarks
        const q = query(
          collection(db, 'users', authUser.uid, 'bookmarks'),
          orderBy('createdAt', 'desc'),
          limit(5)
        );
        const querySnapshot = await getDocs(q);
        setBookmarks(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div className="py-20 text-center dark:text-white">Loading...</div>;
  if (!user) return <div className="py-20 text-center dark:text-white">Please login to view your dashboard</div>;

  const stats = [
    { label: 'Saved Tools', value: bookmarks.filter(b => b.itemType === 'tool').length, icon: Calculator, color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400' },
    { label: 'Saved Forms', value: bookmarks.filter(b => b.itemType === 'form').length, icon: FileText, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400' },
    { label: 'Applications', value: 0, icon: Landmark, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 dark:text-indigo-400' },
    { label: 'Saved Schemes', value: bookmarks.filter(b => b.itemType === 'scheme').length, icon: Sprout, color: 'text-orange-600 bg-orange-50 dark:bg-orange-900/20 dark:text-orange-400' },
  ];

  return (
    <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
          <div className="flex items-center space-x-6 mb-6 md:mb-0">
            <img src={user.photoURL} alt={user.displayName} className="w-20 h-20 rounded-3xl border-4 border-white dark:border-gray-800 shadow-xl" />
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Namaste, {user.displayName}!</h1>
              <p className="text-gray-500 dark:text-gray-400 font-medium flex items-center mt-1">
                <Mail size={14} className="mr-2" /> {user.email}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {user?.role === 'admin' && (
              <>
                <Link 
                  to="/admin"
                  className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 dark:shadow-none"
                >
                  <Settings size={18} className="mr-2" /> Admin Panel
                </Link>
                <button 
                  onClick={handleSync}
                  disabled={syncing}
                  className="flex items-center px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-100 dark:shadow-none disabled:opacity-50"
                >
                  <RefreshCw size={18} className={`mr-2 ${syncing ? 'animate-spin' : ''}`} /> {syncing ? 'Syncing...' : 'Sync Content'}
                </button>
              </>
            )}
            <button 
              onClick={() => setShowInterstitial(true)}
              className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 dark:shadow-none"
            >
              <Settings size={18} className="mr-2" /> Go Premium
            </button>
            <button onClick={() => signOut(auth)} className="flex items-center px-6 py-3 bg-white dark:bg-gray-900 text-red-600 dark:text-red-400 rounded-xl font-bold border border-red-100 dark:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
              <LogOut size={18} className="mr-2" /> Logout
            </button>
          </div>
        </div>

        <InterstitialAd isOpen={showInterstitial} onClose={() => setShowInterstitial(false)} />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        <GoogleAd className="mb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="p-8 border-b border-gray-50 dark:border-gray-800 flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                  <Clock size={20} className="mr-2 text-indigo-600 dark:text-indigo-400" /> Recent Bookmarks
                </h3>
                <Link to="/bookmarks" className="text-indigo-600 dark:text-indigo-400 font-bold text-sm hover:underline">View All</Link>
              </div>
              <div className="p-8">
                {bookmarks.length > 0 ? (
                  <div className="space-y-6">
                    {bookmarks.map((bookmark) => (
                      <Link key={bookmark.id} to={bookmark.path} className="flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-2xl transition-colors border border-transparent hover:border-gray-100 dark:hover:border-gray-700">
                        <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mr-4">
                          <Bookmark size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 dark:text-white text-sm">{bookmark.title}</h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{bookmark.itemType}</p>
                        </div>
                        <ArrowRight size={16} className="ml-auto text-gray-300 dark:text-gray-600" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center text-gray-300 dark:text-gray-700 mx-auto mb-4">
                      <Bookmark size={32} />
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">No bookmarks yet.</p>
                    <Link to="/" className="text-indigo-600 dark:text-indigo-400 font-bold text-sm hover:underline mt-2 inline-block">Explore tools & services</Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {/* Profile Card */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 p-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <User size={20} className="mr-2 text-indigo-600 dark:text-indigo-400" /> Profile Details
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Full Name</label>
                  <p className="text-gray-900 dark:text-white font-medium">{user.displayName}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Email Address</label>
                  <p className="text-gray-900 dark:text-white font-medium">{user.email}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Member Since</label>
                  <p className="text-gray-900 dark:text-white font-medium">{new Date(user.metadata.creationTime).toLocaleDateString()}</p>
                </div>
              </div>
              <button className="w-full mt-8 flex items-center justify-center px-6 py-3 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Settings size={18} className="mr-2" /> Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
