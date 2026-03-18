import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Shield, FileText, Mail, HelpCircle } from 'lucide-react';

export const InfoPage = () => {
  const { page } = useParams();
  
  const content: Record<string, { title: string, icon: any, text: string }> = {
    privacy: {
      title: 'Privacy Policy',
      icon: Shield,
      text: 'Your privacy is important to us. We do not store your personal data on our servers unless explicitly required for the service. Most tools operate locally in your browser.'
    },
    terms: {
      title: 'Terms of Service',
      icon: FileText,
      text: 'By using India Utility Hub, you agree to use the services for lawful purposes. We are not responsible for any data loss or incorrect information provided by external government portals.'
    },
    contact: {
      title: 'Contact Us',
      icon: Mail,
      text: 'Have questions or feedback? Reach out to us at support@indiautilityhub.com. We usually respond within 24-48 hours.'
    },
    help: {
      title: 'Help Center',
      icon: HelpCircle,
      text: 'Need help using our tools? Check our step-by-step guides for Aadhaar, PAN, and other services. If you still have issues, contact our support team.'
    }
  };

  const pageData = content[page || 'help'] || content.help;

  return (
    <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center text-indigo-600 dark:text-indigo-400 font-bold mb-8 hover:underline">
          <ArrowLeft size={16} className="mr-2" /> Back to Home
        </Link>
        
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 p-12">
          <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-8">
            <pageData.icon size={32} />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">{pageData.title}</h1>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              {pageData.text}
            </p>
            <div className="p-8 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700">
              <h4 className="font-bold text-gray-900 dark:text-white mb-4">Note for Users</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                India Utility Hub is an independent platform and is not affiliated with any government organization. We provide links to official portals for your convenience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
