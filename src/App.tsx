import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header, Footer } from './components/Layout';
import { Home } from './pages/Home';
import { DailyTools, DocumentTools } from './pages/Tools';
import { GovtServices, Certificates, Schemes, ServiceDetail } from './pages/Services';
import { Calculator, AgeCalculator } from './pages/ToolDetail';
import { PasswordGenerator, QRGenerator, GSTCalculator, EMICalculator, WordCounter, ToDoList, CurrencyConverter, QuickNotes, ImageToPDF, DigitalSignature, ImageResizer, ImageCompressor, PDFToWord, BackgroundRemover, PassportPhotoMaker } from './pages/MoreTools';
import { FormsDirectory } from './pages/Forms';
import { ResumeBuilder } from './pages/ResumeBuilder';
import { Dashboard } from './pages/Dashboard';
import { AIAssistant } from './components/AIAssistant';
import { NotFound } from './pages/NotFound';
import { InfoPage } from './pages/Info';
import { Admin } from './pages/Admin';

import { useState, useEffect } from 'react';
import { InterstitialAd } from './components/Ads';
import { checkAndSeed } from './services/dataService';

export default function App() {
  const [showAd, setShowAd] = useState(false);

  // Show ad once per session for demo
  useEffect(() => {
    checkAndSeed();
    const hasSeenAd = sessionStorage.getItem('hasSeenAd');
    if (!hasSeenAd) {
      const timer = setTimeout(() => {
        setShowAd(true);
        sessionStorage.setItem('hasSeenAd', 'true');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-900">
        <Header />
        <InterstitialAd isOpen={showAd} onClose={() => setShowAd(false)} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/daily-tools" element={<DailyTools />} />
            <Route path="/document-tools" element={<DocumentTools />} />
            <Route path="/govt-services" element={<GovtServices />} />
            <Route path="/certificates" element={<Certificates />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/forms" element={<FormsDirectory />} />
            
            {/* Service Details */}
            <Route path="/:type/:id" element={<ServiceDetail />} />
            <Route path="/tool-info/:id" element={<ServiceDetail />} />
            
            {/* Tool Details */}
            <Route path="/tools/calculator" element={<Calculator />} />
            <Route path="/tools/age-calculator" element={<AgeCalculator />} />
            <Route path="/tools/password-generator" element={<PasswordGenerator />} />
            <Route path="/tools/qr-generator" element={<QRGenerator />} />
            <Route path="/tools/gst-calculator" element={<GSTCalculator />} />
            <Route path="/tools/emi-calculator" element={<EMICalculator />} />
            <Route path="/tools/word-counter" element={<WordCounter />} />
            <Route path="/tools/todo-list" element={<ToDoList />} />
            <Route path="/tools/currency-converter" element={<CurrencyConverter />} />
            <Route path="/tools/quick-notes" element={<QuickNotes />} />
            <Route path="/tools/image-to-pdf" element={<ImageToPDF />} />
            <Route path="/tools/digital-signature" element={<DigitalSignature />} />
            <Route path="/tools/image-resizer" element={<ImageResizer />} />
            <Route path="/tools/image-compressor" element={<ImageCompressor />} />
            <Route path="/tools/pdf-word" element={<PDFToWord />} />
            <Route path="/tools/bg-remove" element={<BackgroundRemover />} />
            <Route path="/tools/passport-photo" element={<PassportPhotoMaker />} />
            <Route path="/tools/resume-builder" element={<ResumeBuilder />} />
            
            {/* User Dashboard */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/bookmarks" element={<Dashboard />} />
            <Route path="/admin" element={<Admin />} />
            
            {/* Info Pages */}
            <Route path="/:page" element={<InfoPage />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <AIAssistant />
      </div>
    </Router>
  );
}
