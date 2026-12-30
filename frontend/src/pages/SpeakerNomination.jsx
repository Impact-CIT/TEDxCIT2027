import React from 'react';

export default function SpeakerNomination() {
  const handleBackToHome = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new Event('popstate'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full min-h-[75vh] bg-[#000000] text-[#F5F5F2] flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="relative w-full max-w-lg bg-[#0C0C0E] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/90 overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-64 h-64 bg-[#EB0028]/15 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EB0028]/15 border border-[#EB0028]/30 text-[10px] font-mono text-[#EB0028] uppercase tracking-widest font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EB0028] animate-pulse" />
            <span>REGISTRATIONS CLOSED</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight mb-3">
          Speaker Nominations <span className="text-[#EB0028]">Closed</span>
        </h1>

        <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6">
          Speaker nomination forms are closed. For further queries, please contact the organisers.
        </p>

        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={handleBackToHome}
            className="w-full sm:w-auto py-3 px-6 border border-white/15 hover:border-white/30 bg-white/5 hover:bg-white/10 text-white text-xs font-mono uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
}
