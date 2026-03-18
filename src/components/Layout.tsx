import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Search, Menu, X, User, LogIn, LogOut, 
  LayoutDashboard, Bookmark, Settings, 
  Calculator, FileText, Landmark, Award, Sprout, MessageSquare,
  Sun, Moon
} from 'lucide-react';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signOut, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        const userRef = doc(db, 'users', authUser.uid);
        const userSnap = await getDoc(userRef);
        const userData = userSnap.exists() ? userSnap.data() : {};
        setUser({ ...authUser, ...userData });
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      
      if (!userSnap.exists()) {
        const isAdmin = user.email === 'smartrupesh2007@gmail.com';
        await setDoc(userRef, {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          role: isAdmin ? 'admin' : 'user',
          createdAt: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const handleLogout = () => signOut(auth);

  const navLinks = [
    { name: 'Daily Tools', path: '/daily-tools', icon: Calculator },
    { name: 'Document Tools', path: '/document-tools', icon: FileText },
    { name: 'Govt Services', path: '/govt-services', icon: Landmark },
    { name: 'Certificates', path: '/certificates', icon: Award },
    { name: 'Schemes', path: '/schemes', icon: Sprout },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
              I
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white hidden sm:block">India Utility Hub</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${
                  location.pathname === link.path ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleTheme}
              className="p-2 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <button className="p-2 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              <Search size={20} />
            </button>
            
            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <img src={user.photoURL} alt={user.displayName} className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700" />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 py-2 hidden group-hover:block animate-in fade-in slide-in-from-top-2 duration-200">
                  <Link to="/dashboard" className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <LayoutDashboard size={16} className="mr-2" /> Dashboard
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="flex items-center px-4 py-2 text-sm text-indigo-600 dark:text-indigo-400 hover:bg-gray-50 dark:hover:bg-gray-700 font-bold">
                      <Settings size={16} className="mr-2" /> Admin Panel
                    </Link>
                  )}
                  <Link to="/bookmarks" className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <Bookmark size={16} className="mr-2" /> Bookmarks
                  </Link>
                  <button onClick={handleLogout} className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                    <LogOut size={16} className="mr-2" /> Logout
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={handleLogin}
                className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium shadow-sm"
              >
                <LogIn size={16} />
                <span>Login</span>
              </button>
            )}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center space-x-3 px-3 py-3 rounded-lg text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <link.icon size={20} />
                  <span>{link.name}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export const Footer = () => (
  <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">I</div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">India Utility Hub</span>
          </Link>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
            Empowering citizens with easy access to daily tools, government forms, certificates, and schemes. One platform for all your essential needs.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
            <li><Link to="/daily-tools" className="hover:text-indigo-600 dark:hover:text-indigo-400">Daily Tools</Link></li>
            <li><Link to="/document-tools" className="hover:text-indigo-600 dark:hover:text-indigo-400">Document Tools</Link></li>
            <li><Link to="/govt-services" className="hover:text-indigo-600 dark:hover:text-indigo-400">Govt Services</Link></li>
            <li><Link to="/schemes" className="hover:text-indigo-600 dark:hover:text-indigo-400">Govt Schemes</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
            <li><Link to="/help" className="hover:text-indigo-600 dark:hover:text-indigo-400">Help Center</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-600 dark:hover:text-indigo-400">Contact Us</Link></li>
            <li><Link to="/privacy" className="hover:text-indigo-600 dark:hover:text-indigo-400">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-indigo-600 dark:hover:text-indigo-400">Terms of Service</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white mb-6">Connect</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Stay updated with the latest schemes and tools.</p>
          <div className="flex space-x-4">
            {/* Social icons could go here */}
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-500 dark:text-gray-400 text-sm">© 2026 India Utility Hub. All rights reserved.</p>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-4 md:mt-0">Made with ❤️ for India</p>
      </div>
    </div>
  </footer>
);
