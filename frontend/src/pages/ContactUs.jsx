import React, { useEffect } from 'react';
import { MapPin, Phone, ArrowLeft, ExternalLink } from 'lucide-react';
import SPEAK_CONFIG from '../config/speakConfig';

export default function ContactUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#000000] text-[#F5F5F2] pt-28 pb-20 px-4 sm:px-8 lg:px-14 xl:px-20 font-sans selection:bg-[#EB0028] selection:text-white">
      <div className="max-w-5xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-[#8E8E93] hover:text-[#EB0028] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO HOME</span>
          </a>
        </div>

        {/* Header */}
        <div className="border-b border-[#262626] pb-8 mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase">
            Contact <span className="text-[#EB0028]">Us</span>
          </h1>
          <p className="mt-3 text-sm font-mono text-[#8E8E93]">
            TEDx Chennai Institute of Technology Organizing Committee
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Official Contact Card (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Campus Address Card */}
            <div className="bg-[#0A0A0A] border border-[#1F1F1F] p-6 sm:p-7 rounded-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-[#EB0028]/10 border border-[#EB0028]/30 flex items-center justify-center text-[#EB0028] shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#8E8E93]">
                    Physical Campus & Registered Office
                  </h3>
                  <p className="text-lg font-bold text-white mt-1">Chennai Institute of Technology</p>
                  <p className="text-sm text-[#A1A1A6] mt-1.5 leading-relaxed">
                    Sarathy Nagar, Kundrathur, SH-113, Chennai,<br />
                    Tamil Nadu 600069, India.
                  </p>
                  <div className="mt-3">
                    <a
                      href="https://maps.google.com/?q=Chennai+Institute+of+Technology"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#EB0028] hover:underline uppercase"
                    >
                      <span>View on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>


            {/* License Note */}
            <div className="p-4 bg-[#121212] border border-[#262626] rounded-sm text-xs text-[#8E8E93] leading-relaxed">
              <strong className="text-white">Independent Event Disclosure:</strong> TEDxCIT 2026 is operated under a license from TED Conferences LLC. For inquiries regarding global TED programs, visit <a href="https://www.ted.com" target="_blank" rel="noreferrer" className="text-[#EB0028] underline">ted.com</a>.
            </div>

          </div>

          {/* Right Column: Organiser Contacts (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-[#0A0A0A] border border-[#1F1F1F] p-6 sm:p-8 rounded-sm">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-sm bg-[#EB0028]/10 border border-[#EB0028]/30 flex items-center justify-center text-[#EB0028] shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-widest text-[#8E8E93]">
                    Organising Team
                  </h3>
                  <p className="text-lg font-bold text-white mt-1">Organiser Contacts</p>
                  <p className="text-xs text-[#8E8E93] mt-1">
                    Reach out directly for queries regarding events, passes, or collaborations.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {SPEAK_CONFIG.contacts.map((contact) => (
                  <div
                    key={contact.phone}
                    className="bg-[#121212] border border-[#262626] p-4 rounded-sm flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-white">{contact.name}</p>
                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                        className="text-xs font-mono text-[#EB0028] hover:underline mt-1 inline-block"
                      >
                        {contact.phone}
                      </a>
                    </div>
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                      aria-label={`Call ${contact.name}`}
                      className="w-9 h-9 shrink-0 rounded-sm border border-[#2B2B2B] hover:border-[#EB0028] flex items-center justify-center text-[#A1A1A6] hover:text-[#EB0028] transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

