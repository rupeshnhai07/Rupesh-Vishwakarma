import React, { useMemo, useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowRight, CheckCircle, Landmark, Award, 
  Sprout, ExternalLink, FileText, Info, ShieldCheck, Star,
  Fingerprint, CreditCard, UserCheck, Truck, Globe, ShoppingBag,
  Baby, Skull, IndianRupee, Users, Home, Heart, GraduationCap, HeartPulse
} from 'lucide-react';
import { useContent, useAllContent, DynamicContent } from '../services/dataService';

export const IconComponent = ({ name, size = 28 }: { name: string, size?: number }) => {
  const icons: { [key: string]: any } = {
    Fingerprint, CreditCard, UserCheck, Truck, Globe, ShoppingBag,
    Baby, Skull, IndianRupee, Users, Home, Landmark, Award, Sprout,
    Heart, GraduationCap, HeartPulse, Star, FileText
  };
  const Icon = icons[name] || Landmark;
  return <Icon size={size} />;
};

const ServiceCard = ({ service, type }: { service: DynamicContent, type: string }) => (
  <div
    className="group bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col h-full"
  >
    <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
      <IconComponent name={service.icon} />
    </div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
    <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed flex-grow">{service.description}</p>
    
    <div className="space-y-3 mt-auto">
      <Link
        to={`/${type}/${service.id}`}
        className="flex items-center justify-center w-full py-3 bg-gray-50 dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 font-bold text-sm rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
      >
        View Details <ArrowRight size={16} className="ml-2" />
      </Link>
      
      {service.link && (
        <a
          href={service.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full py-3 bg-indigo-600 dark:bg-indigo-700 text-white font-bold text-sm rounded-xl hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-100 dark:shadow-none"
        >
          Apply Online <ExternalLink size={16} className="ml-2" />
        </a>
      )}
    </div>
  </div>
);

export const GovtServices = () => {
  const [services, setServices] = useState<DynamicContent[]>([]);

  useEffect(() => {
    return useContent('service', setServices);
  }, []);

  return (
    <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">Government Services</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            Step-by-step guides and official links for major Indian government services.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => (
            <ServiceCard key={service.id} service={service} type="govt-services" />
          ))}
        </div>
      </div>
    </div>
  );
};

export const Certificates = () => {
  const [certificates, setCertificates] = useState<DynamicContent[]>([]);

  useEffect(() => {
    return useContent('certificate', setCertificates);
  }, []);

  return (
    <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">Certificates Directory</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            Information on how to apply for various essential certificates in India.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map(service => (
            <ServiceCard key={service.id} service={service} type="certificates" />
          ))}
        </div>
      </div>
    </div>
  );
};

export const Schemes = () => {
  const [schemes, setSchemes] = useState<DynamicContent[]>([]);

  useEffect(() => {
    return useContent('scheme', setSchemes);
  }, []);

  return (
    <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">Government Schemes</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            Learn about eligibility, benefits, and application processes for major welfare schemes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {schemes.map(service => (
            <ServiceCard key={service.id} service={service} type="schemes" />
          ))}
        </div>
      </div>
    </div>
  );
};

export const ServiceDetail = () => {
  const { type, id } = useParams();
  const [allContent, setAllContent] = useState<DynamicContent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return useAllContent((data) => {
      setAllContent(data);
      setLoading(false);
    });
  }, []);
  
  const service = useMemo(() => {
    return allContent.find(s => s.id === id);
  }, [allContent, id]);

  if (loading) {
    return (
      <div className="py-20 flex items-center justify-center min-h-screen bg-gray-50/50 dark:bg-gray-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="py-20 text-center min-h-screen bg-gray-50/50 dark:bg-gray-950 px-4">
        <div className="max-w-md mx-auto bg-white dark:bg-gray-900 p-12 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800">
          <div className="w-20 h-20 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center text-red-600 dark:text-red-400 mx-auto mb-6">
            <Info size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Content Not Found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            We couldn't find the service or tool you're looking for. It might have been moved or doesn't exist.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors"
          >
            <ArrowRight size={18} className="mr-2 rotate-180" /> Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isTool = type === 'tool-info' || !!service.path;

  return (
    <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => window.history.back()}
          className="inline-flex items-center text-indigo-600 dark:text-indigo-400 font-bold mb-8 hover:underline"
        >
          <ArrowRight size={16} className="mr-2 rotate-180" /> Back
        </button>
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
          <div className="p-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <IconComponent name={service.icon} size={32} />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{service.title}</h1>
                  <p className="text-gray-500 dark:text-gray-400 font-medium">{service.category}</p>
                </div>
              </div>
              {service.link && (
                <a
                  href={service.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 dark:bg-indigo-700 text-white rounded-xl font-bold hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-200 dark:shadow-none hover:-translate-y-0.5"
                >
                  Apply Online <ExternalLink size={18} className="ml-2" />
                </a>
              )}
            </div>

            <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 leading-relaxed">{service.description}</p>

            {service.eligibility && (
              <div className="mb-12 p-8 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                <h3 className="text-lg font-bold text-emerald-900 dark:text-emerald-100 mb-3 flex items-center">
                  <ShieldCheck size={20} className="mr-2" /> Eligibility Criteria
                </h3>
                <p className="text-emerald-700 dark:text-emerald-300 leading-relaxed">{service.eligibility}</p>
              </div>
            )}

            {isTool && (
              <div className="mb-12 p-8 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800">
                <div className="flex flex-col sm:flex-row items-center justify-between">
                  <div className="mb-6 sm:mb-0">
                    <h4 className="font-bold text-indigo-900 dark:text-indigo-100 mb-1">Ready to use this tool?</h4>
                    <p className="text-indigo-700 dark:text-indigo-300 text-sm">Start using the {service.title} directly in your browser.</p>
                  </div>
                  <Link
                    to={service.path || '#'}
                    className="inline-flex items-center px-8 py-4 bg-indigo-600 dark:bg-indigo-700 text-white rounded-xl font-bold hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-200 dark:shadow-none"
                  >
                    Use Tool Now <ArrowRight size={18} className="ml-2" />
                  </Link>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              {service.requirements && (
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                    <FileText size={20} className="mr-2 text-indigo-600 dark:text-indigo-400" /> Required Documents
                  </h3>
                  <ul className="space-y-4">
                    {service.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start space-x-3 text-gray-600 dark:text-gray-400">
                        <CheckCircle size={18} className="text-green-500 mt-1 shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.benefits && (
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                    <Award size={20} className="mr-2 text-indigo-600 dark:text-indigo-400" /> Benefits
                  </h3>
                  <ul className="space-y-4">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start space-x-3 text-gray-600 dark:text-gray-400">
                        <CheckCircle size={18} className="text-green-500 mt-1 shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {service.steps && (
              <div className="mb-12">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <Info size={20} className="mr-2 text-indigo-600 dark:text-indigo-400" /> Application Process
                </h3>
                <div className="space-y-6">
                  {service.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-indigo-600 dark:bg-indigo-700 text-white rounded-full flex items-center justify-center font-bold shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 pt-1">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {service.link && (
              <div className="flex flex-col sm:flex-row items-center justify-between p-8 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800">
                <div className="mb-6 sm:mb-0">
                  <h4 className="font-bold text-indigo-900 dark:text-indigo-100 mb-1">Ready to apply?</h4>
                  <p className="text-indigo-700 dark:text-indigo-300 text-sm">Visit the official portal to start your application.</p>
                </div>
                <a
                  href={service.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-indigo-600 dark:bg-indigo-700 text-white rounded-xl font-bold hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors shadow-lg shadow-indigo-200 dark:shadow-none"
                >
                  Apply Online <ExternalLink size={18} className="ml-2" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
