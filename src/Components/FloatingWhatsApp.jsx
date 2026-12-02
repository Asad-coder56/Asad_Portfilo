import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { siteConfig } from '../config/siteConfig.js';

const FloatingWhatsApp = () => {
  const prefilled = encodeURIComponent(
    "Hi Med One Solutions, I visited your portfolio and would like to discuss a project."
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[70]">
      <a
        href={`${siteConfig.contact.whatsappUrl}?text=${prefilled}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Med One Solutions"
        className="group relative flex items-center gap-2.5 px-3.5 py-3 sm:px-4 sm:py-3 rounded-2xl border transition-all duration-150 hover:-translate-y-1 active:translate-y-[2px]"
        style={{
          background: 'linear-gradient(180deg, #22c55e 0%, #16a34a 100%)',
          borderColor: '#22c55e',
          color: '#ffffff',
          boxShadow: '0 4px 0 #15803d, 0 12px 28px rgba(22, 163, 74, 0.42), inset 0 1.5px 0 rgba(255,255,255,0.3)',
        }}
      >
        {/* Soft pulse ring */}
        <span
          aria-hidden="true"
          className="wa-pulse-ring absolute inset-0 rounded-2xl pointer-events-none"
          style={{ border: '2px solid #22c55e' }}
        />

        <FaWhatsapp className="text-xl sm:text-lg relative z-10 flex-shrink-0" />
        <span className="hidden md:inline text-xs font-mono font-bold tracking-wide relative z-10 whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
};

export default FloatingWhatsApp;
