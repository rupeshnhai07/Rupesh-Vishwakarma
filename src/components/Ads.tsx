import React, { useEffect, useState } from 'react';
import { X, ExternalLink } from 'lucide-react';

interface AdProps {
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical';
  className?: string;
}

/**
 * GoogleAd Component
 * 
 * Note: For real Google AdSense, you need to:
 * 1. Have an approved AdSense account.
 * 2. Add the AdSense script to your index.html:
 *    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
 * 3. Set your VITE_GOOGLE_ADSENSE_CLIENT ID in .env
 */
export const GoogleAd: React.FC<AdProps> = ({ slot, format = 'auto', className = '' }) => {
  const [adLoaded, setAdLoaded] = useState(false);
  const adClient = import.meta.env.VITE_GOOGLE_ADSENSE_CLIENT;

  useEffect(() => {
    if (adClient && !adLoaded) {
      try {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        setAdLoaded(true);
      } catch (e) {
        console.error('AdSense error:', e);
      }
    }
  }, [adClient, adLoaded]);

  if (!adClient) {
    // Simulated Ad for Preview/Development
    return (
      <div className={`bg-gray-100 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col items-center justify-center p-4 min-h-[100px] relative group ${className}`}>
        <div className="absolute top-2 right-2 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Sponsored</span>
          <X size={12} className="text-gray-400 cursor-pointer" />
        </div>
        
        <div className="flex items-center space-x-4 w-full">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
            <ExternalLink size={20} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">Premium Financial Tools</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">Upgrade your business with our pro calculators and document tools.</p>
          </div>
          <button className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap">
            Learn More
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`ad-container my-4 ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adClient}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
};

export const InterstitialAd: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 max-w-lg w-full overflow-hidden relative animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-100 dark:bg-gray-800 text-gray-500 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors z-10"
        >
          <X size={20} />
        </button>
        
        <div className="aspect-video bg-indigo-600 flex flex-col items-center justify-center text-white p-12 text-center relative">
           <div className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-widest opacity-60">Advertisement</div>
           <ExternalLink size={64} className="mb-6 opacity-20 absolute" />
           <h2 className="text-3xl font-black mb-4 relative z-10">SmartSeva Pro</h2>
           <p className="text-indigo-100 mb-8 relative z-10">Get unlimited access to all premium document tools and government forms with zero ads.</p>
           <button className="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-black hover:bg-indigo-50 transition-all shadow-xl relative z-10">
             Upgrade Now
           </button>
        </div>
        
        <div className="p-6 bg-gray-50 dark:bg-gray-800/50 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Landmark size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900 dark:text-white">SmartSeva Digital</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Trusted by 1M+ users</p>
            </div>
          </div>
          <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-bold text-sm">
            Visit Site <ExternalLink size={14} className="ml-1" />
          </div>
        </div>
      </div>
    </div>
  );
};

import { Landmark } from 'lucide-react';
