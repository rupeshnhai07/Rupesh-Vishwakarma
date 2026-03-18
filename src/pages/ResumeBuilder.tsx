import React, { useState } from 'react';
import { ToolLayout } from './ToolDetail';
import { User, Mail, Phone, MapPin, Briefcase, GraduationCap, Plus, Trash2, Download, FileText } from 'lucide-react';
import { jsPDF } from "jspdf";
import html2canvas from 'html2canvas';

export const ResumeBuilder = () => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    summary: ''
  });

  const [experience, setExperience] = useState([{ id: 1, company: '', role: '', duration: '', desc: '' }]);
  const [education, setEducation] = useState([{ id: 1, school: '', degree: '', year: '' }]);

  const addExperience = () => setExperience([...experience, { id: Date.now(), company: '', role: '', duration: '', desc: '' }]);
  const addEducation = () => setEducation([...education, { id: Date.now(), school: '', degree: '', year: '' }]);

  const removeExperience = (id: number) => setExperience(experience.filter(e => e.id !== id));
  const removeEducation = (id: number) => setEducation(education.filter(e => e.id !== id));

  const downloadResume = async () => {
    const element = document.getElementById('resume-preview');
    if (!element) return;
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${profile.name || 'resume'}.pdf`);
  };

  return (
    <div className="py-20 bg-gray-50/50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Form Side */}
          <div className="lg:w-1/2 space-y-8">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
                <User size={20} className="mr-2 text-indigo-600 dark:text-indigo-400" /> Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Full Name</label>
                  <input type="text" className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Email</label>
                  <input type="email" className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Phone</label>
                  <input type="text" className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white" value={profile.phone} onChange={e => setProfile({...profile, phone: e.target.value})} />
                </div>
                <div className="col-span-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Location</label>
                  <input type="text" className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white" value={profile.location} onChange={e => setProfile({...profile, location: e.target.value})} />
                </div>
                <div className="col-span-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Professional Summary</label>
                  <textarea className="w-full p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 h-32 text-gray-900 dark:text-white" value={profile.summary} onChange={e => setProfile({...profile, summary: e.target.value})} />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                  <Briefcase size={20} className="mr-2 text-indigo-600 dark:text-indigo-400" /> Work Experience
                </h3>
                <button onClick={addExperience} className="p-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
                  <Plus size={20} />
                </button>
              </div>
              <div className="space-y-8">
                {experience.map((exp, idx) => (
                  <div key={exp.id} className="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 relative group">
                    <button onClick={() => removeExperience(exp.id)} className="absolute top-4 right-4 p-2 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 size={18} />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Company</label>
                        <input type="text" className="w-full p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white" value={exp.company} onChange={e => {
                          const newExp = [...experience];
                          newExp[idx].company = e.target.value;
                          setExperience(newExp);
                        }} />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Role</label>
                        <input type="text" className="w-full p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white" value={exp.role} onChange={e => {
                          const newExp = [...experience];
                          newExp[idx].role = e.target.value;
                          setExperience(newExp);
                        }} />
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Duration</label>
                        <input type="text" className="w-full p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white" value={exp.duration} onChange={e => {
                          const newExp = [...experience];
                          newExp[idx].duration = e.target.value;
                          setExperience(newExp);
                        }} />
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Description</label>
                        <textarea className="w-full p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white h-24" value={exp.desc} onChange={e => {
                          const newExp = [...experience];
                          newExp[idx].desc = e.target.value;
                          setExperience(newExp);
                        }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                  <GraduationCap size={20} className="mr-2 text-indigo-600 dark:text-indigo-400" /> Education
                </h3>
                <button onClick={addEducation} className="p-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
                  <Plus size={20} />
                </button>
              </div>
              <div className="space-y-8">
                {education.map((edu, idx) => (
                  <div key={edu.id} className="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 relative group">
                    <button onClick={() => removeEducation(edu.id)} className="absolute top-4 right-4 p-2 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 size={18} />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">School/University</label>
                        <input type="text" className="w-full p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white" value={edu.school} onChange={e => {
                          const newEdu = [...education];
                          newEdu[idx].school = e.target.value;
                          setEducation(newEdu);
                        }} />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Degree</label>
                        <input type="text" className="w-full p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white" value={edu.degree} onChange={e => {
                          const newEdu = [...education];
                          newEdu[idx].degree = e.target.value;
                          setEducation(newEdu);
                        }} />
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Year</label>
                        <input type="text" className="w-full p-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white" value={edu.year} onChange={e => {
                          const newEdu = [...education];
                          newEdu[idx].year = e.target.value;
                          setEducation(newEdu);
                        }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Preview Side */}
          <div className="lg:w-1/2">
            <div className="sticky top-24">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Live Preview</h3>
                <button onClick={downloadResume} className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 dark:shadow-none">
                  <Download size={18} className="mr-2" /> Download PDF
                </button>
              </div>
              <div id="resume-preview" className="bg-white shadow-2xl rounded-xl p-12 min-h-[800px] border border-gray-100">
                <div className="border-b-4 border-indigo-600 pb-8 mb-8">
                  <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{profile.name || 'Your Name'}</h1>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    {profile.email && <span className="flex items-center"><Mail size={14} className="mr-2" /> {profile.email}</span>}
                    {profile.phone && <span className="flex items-center"><Phone size={14} className="mr-2" /> {profile.phone}</span>}
                    {profile.location && <span className="flex items-center"><MapPin size={14} className="mr-2" /> {profile.location}</span>}
                  </div>
                </div>

                {profile.summary && (
                  <div className="mb-10">
                    <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-4">Summary</h4>
                    <p className="text-gray-700 leading-relaxed text-sm">{profile.summary}</p>
                  </div>
                )}

                {experience.some(e => e.company || e.role) && (
                  <div className="mb-10">
                    <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-6">Experience</h4>
                    <div className="space-y-8">
                      {experience.map(exp => (
                        <div key={exp.id}>
                          <div className="flex justify-between items-start mb-2">
                            <h5 className="font-bold text-gray-900">{exp.role || 'Role'}</h5>
                            <span className="text-xs font-bold text-gray-400">{exp.duration || 'Duration'}</span>
                          </div>
                          <p className="text-sm text-indigo-600 font-bold mb-2">{exp.company || 'Company Name'}</p>
                          <p className="text-sm text-gray-600 leading-relaxed">{exp.desc || 'Job description goes here...'}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {education.some(e => e.school || e.degree) && (
                  <div className="mb-10">
                    <h4 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-6">Education</h4>
                    <div className="space-y-6">
                      {education.map(edu => (
                        <div key={edu.id}>
                          <div className="flex justify-between items-start mb-1">
                            <h5 className="font-bold text-gray-900">{edu.degree || 'Degree'}</h5>
                            <span className="text-xs font-bold text-gray-400">{edu.year || 'Year'}</span>
                          </div>
                          <p className="text-sm text-gray-600">{edu.school || 'School/University'}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
