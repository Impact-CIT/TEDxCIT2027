import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mic } from 'lucide-react';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ApplyToSpeakModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (!isOpen) return undefined;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (typeof window !== 'undefined' && window.__lenis) {
      window.__lenis.stop();
    }
    return () => {
      document.body.style.overflow = originalOverflow;
      if (typeof window !== 'undefined' && window.__lenis) {
        window.__lenis.start();
      }
    };
  }, [isOpen]);

  // Focus trap
  useEffect(() => {
    if (!isOpen || !dialogRef.current) return undefined;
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
      } else if (document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    el.addEventListener('keydown', handleTab);
    return () => {
      clearTimeout(timer);
      el.removeEventListener('keydown', handleTab);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 select-none font-sans">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm cursor-pointer"
            aria-hidden="true"
          />

          {/* Modal Dialog Card */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-modal-heading"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg bg-[#0C0C0E] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/90 overflow-hidden"
          >
            {/* Background Red Ambient Accent */}
            <div
              className="absolute -top-24 -right-24 w-64 h-64 bg-[#EB0028]/15 rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#8E8E93] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Eyebrow Status Pill */}
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EB0028]/15 border border-[#EB0028]/30 text-[10px] font-mono text-[#EB0028] uppercase tracking-widest font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EB0028] animate-pulse" />
                <span>REGISTRATIONS CLOSED</span>
              </span>
            </div>

            {/* Modal Heading */}
            <h2
              id="apply-modal-heading"
              className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight mb-3"
            >
              Speaker Applications <span className="text-[#EB0028]">Closed</span>
            </h2>

            {/* Notice Description */}
            <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6">
              Thank you for your interest in speaking at TEDxCIT 2027. Speaker registrations for this cycle are now over.
            </p>

            {/* Callout Card */}
            <div className="bg-[#141418] border border-white/10 rounded-xl p-5 mb-6 relative overflow-hidden">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#EB0028]/15 border border-[#EB0028]/30 flex items-center justify-center text-[#EB0028] shrink-0 mt-0.5">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm sm:text-base leading-snug">
                    Application Form Currently Closed
                  </h3>
                  <p className="text-[#8E8E93] text-xs sm:text-sm mt-1 leading-relaxed">
                    The application form is currently closed. Please contact the organiser if you have any queries or need further assistance.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto py-3 px-6 border border-white/15 hover:border-white/30 bg-white/5 hover:bg-white/10 text-white text-xs font-mono uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default ApplyToSpeakModal;
