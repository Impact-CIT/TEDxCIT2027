import React, { useEffect, useRef, useCallback } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ApplyToSpeakModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  // Focus trap
  useEffect(() => {
    if (!isOpen || !dialogRef.current) return;

    const el = dialogRef.current;
    const focusable = Array.from(el.querySelectorAll(FOCUSABLE));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    const timer = setTimeout(() => first?.focus(), 60);

    const handleTab = (e) => {
      if (e.key !== 'Tab') return;
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    el.addEventListener('keydown', handleTab);
    return () => {
      clearTimeout(timer);
      el.removeEventListener('keydown', handleTab);
    };
  }, [isOpen]);

  // Escape key handler
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') handleClose();
    },
    [handleClose]
  );

  useEffect(() => {
    if (!isOpen) return;
    window.addEventListener('keydown', handleKeyDown);
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (typeof window !== 'undefined' && window.__lenis) {
      window.__lenis.stop();
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = original;
      if (typeof window !== 'undefined' && window.__lenis) {
        window.__lenis.start();
      }
    };
  }, [isOpen, handleKeyDown]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) handleClose();
  };

  if (!isOpen) return null;

  return (
    <div
      role="presentation"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md transition-all duration-300"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-modal-heading"
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-[#0A0A0A] border border-[#2A2A2A] shadow-2xl shadow-black/95 text-[#F5F5F2]"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: '#E62B1E #111',
        }}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 sm:pt-8 pb-5 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF554F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E62B1E]" />
              <span>TEDxChennai Institute of Technology &bull; 2027</span>
            </div>
            <h2
              id="apply-modal-heading"
              className="text-white font-bold text-2xl sm:text-3xl tracking-tight leading-none"
            >
              Apply to Speak
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="mt-0.5 shrink-0 w-10 h-10 flex items-center justify-center border border-[#2A2A2A] text-[#A0A0A5] hover:border-[#E62B1E] hover:text-white active:bg-[#E62B1E]/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E62B1E] cursor-pointer"
          >
            <span className="text-xl leading-none">✕</span>
          </button>
        </div>

        {/* Modal Body: Closed Notice */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E62B1E]/15 border border-[#E62B1E]/35 text-[10px] font-mono uppercase tracking-[0.18em] text-[#FF554F] font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E62B1E]" aria-hidden="true" />
            <span>Applications Closed</span>
          </div>

          <div className="space-y-3">
            <h3 className="text-white text-xl sm:text-2xl font-bold tracking-tight leading-snug">
              The application form is currently closed
            </h3>
            <p className="text-sm leading-relaxed text-[#A0A0A8]">
              Thank you for your interest in speaking at TEDxCIT 2027. Speaker registrations for this cycle are now over. Please contact the organiser if you have any queries or need further assistance.
            </p>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handleClose}
              className="py-3 px-6 border border-[#2A2A2A] hover:border-white/30 text-[#A0A0A8] hover:text-white font-mono text-xs uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E62B1E] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApplyToSpeakModal;
