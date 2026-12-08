import React, { useState } from 'react';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import WhyChooseUs from './components/WhyChooseUs';
import ProductCatalog from './components/ProductCatalog';
import IncotermsExplorer from './components/IncotermsExplorer';
import ComplianceSection from './components/ComplianceSection';
import GlobalPresence from './components/GlobalPresence';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import RFQBuilderModal from './components/RFQBuilderModal';
import ExportChatbot from './components/ExportChatbot';
import Reveal from './components/Reveal';
import { FileText, MessageCircle } from 'lucide-react';

export default function App() {
  const [rfqItems, setRfqItems] = useState([]);
  const [isRfqModalOpen, setIsRfqModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleToggleRfqItem = (product) => {
    setRfqItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const handleRemoveRfqItem = (id) => {
    setRfqItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAllRfq = () => {
    setRfqItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans selection:bg-sky-500 selection:text-white">
      {/* 1. Official Top Information Bar */}
      <TopBar onOpenRfqModal={() => setIsRfqModalOpen(true)} />

      {/* 2. Responsive Corporate Navigation Header with Hover Dropdowns */}
      <Header
        rfqItemsCount={rfqItems.length}
        onOpenRfqModal={() => setIsRfqModalOpen(true)}
        onSelectCategory={setSelectedCategory}
      />

      {/* 3. Main Business Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onOpenRfqModal={() => setIsRfqModalOpen(true)} />

        {/* 6 Core Business Services (Clean Minimal Cards) */}
        <ServicesSection onOpenRfqModal={() => setIsRfqModalOpen(true)} />

        {/* MedsPrimeHub-Style Stats + Why Choose Us Interactive 6-Tab Section */}
        <WhyChooseUs onOpenRfqModal={() => setIsRfqModalOpen(true)} />

        {/* MedsPrimeHub /products/api-solutions Style Catalog + Sidebar RFQ + Download Brochure */}
        <ProductCatalog
          rfqItems={rfqItems}
          onToggleRfqItem={handleToggleRfqItem}
          onRemoveRfqItem={handleRemoveRfqItem}
          onOpenRfqModal={() => setIsRfqModalOpen(true)}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Interactive Incoterms & Freight Matrix */}
        <Reveal>
          <IncotermsExplorer onOpenRfqModal={() => setIsRfqModalOpen(true)} />
        </Reveal>

        {/* Certifications & CTD Dossier Modules */}
        <Reveal>
          <ComplianceSection onOpenRfqModal={() => setIsRfqModalOpen(true)} />
        </Reveal>

        {/* Global Supply Presence & Logistics Corridors */}
        <Reveal>
          <GlobalPresence />
        </Reveal>

        {/* B2B Export FAQs */}
        <Reveal>
          <FAQSection onOpenRfqModal={() => setIsRfqModalOpen(true)} />
        </Reveal>

        {/* Contact & General Enquiry Section */}
        <Reveal>
          <ContactSection onOpenRfqModal={() => setIsRfqModalOpen(true)} />
        </Reveal>
      </main>

      {/* 4. Corporate Footer */}
      <Footer onOpenRfqModal={() => setIsRfqModalOpen(true)} />

      {/* 5. Interactive RFQ Modal */}
      <RFQBuilderModal
        isOpen={isRfqModalOpen}
        onClose={() => setIsRfqModalOpen(false)}
        rfqItems={rfqItems}
        onRemoveItem={handleRemoveRfqItem}
        onClearAll={handleClearAllRfq}
      />

      {/* 6. Smart Knowledge-Base Export Assistant Chatbot */}
      <ExportChatbot
        rfqItems={rfqItems}
        onToggleRfqItem={handleToggleRfqItem}
        onOpenRfqModal={() => setIsRfqModalOpen(true)}
      />

      {/* 7. Floating WhatsApp Quick-Chat Pill */}
      <a
        href="https://wa.me/919213620741?text=Hello%20PharmaBridge%20Global%2C%20I%20would%20like%20to%20inquire%20about%20your%20pharmaceutical%20%2F%20medical%20products."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-40 flex items-center gap-1.5 sm:gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full shadow-2xl font-bold text-[11px] sm:text-xs border border-white/20 active:scale-95 transition-all hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp Export Desk</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>

      {/* 7. Floating Quote Basket Pill on Mobile Screens */}
      <div className="sm:hidden fixed bottom-3 right-3 z-40 flex items-center gap-2">
        <button
          onClick={() => setIsRfqModalOpen(true)}
          className="flex items-center gap-1.5 bg-sky-600 text-white px-3.5 py-2.5 rounded-full shadow-2xl font-bold text-[11px] border border-white/20 active:scale-95 transition-transform"
        >
          <FileText className="w-4 h-4" />
          <span>Quote Basket</span>
          {rfqItems.length > 0 && (
            <span className="w-5 h-5 flex items-center justify-center bg-white text-sky-800 rounded-full font-black text-[10px]">
              {rfqItems.length}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
