import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, ChevronLeft, ChevronRight, ExternalLink, Download, 
  ZoomIn, ZoomOut, Calendar, Award, Building, ShieldCheck, CheckCircle2 
} from 'lucide-react';

export default function CertificateViewerModal({ certificate, certificates, isOpen, onClose, onSelectCertificate }) {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [viewMode, setViewMode] = useState('image'); // 'image' or 'pdf'

  // Reset zoom and viewMode whenever certificate changes
  useEffect(() => {
    setZoomLevel(1);
    setViewMode('image');
  }, [certificate]);

  // Handle keyboard navigation: Esc to close, ArrowLeft/ArrowRight to cycle
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, certificate, certificates]);

  if (!isOpen || !certificate) return null;

  const currentIndex = certificates.findIndex((c) => c.id === certificate.id);
  const totalCount = certificates.length;

  const handlePrev = () => {
    if (totalCount <= 1) return;
    const prevIdx = (currentIndex - 1 + totalCount) % totalCount;
    onSelectCertificate(certificates[prevIdx]);
  };

  const handleNext = () => {
    if (totalCount <= 1) return;
    const nextIdx = (currentIndex + 1) % totalCount;
    onSelectCertificate(certificates[nextIdx]);
  };

  const toggleZoom = () => {
    setZoomLevel((prev) => (prev === 1 ? 1.4 : 1));
  };

  const isPdf = certificate.fileType === 'pdf' || (certificate.fileUrl && certificate.fileUrl.endsWith('.pdf'));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 overflow-y-auto">
        {/* Soft Backdrop with Blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B0B0E]/85 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-3xl z-10 overflow-hidden shadow-2xl bg-white dark:bg-[#1E1E24] text-[#201B1C] dark:text-[#F8F8F8] border border-[#DED6CE] dark:border-[#2A2A34]"
        >
          {/* Top Control Bar */}
          <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#DED6CE] dark:border-[#2A2A34] bg-[#ECE7E0] dark:bg-[#16161B] shrink-0">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] flex items-center justify-center text-white shrink-0 shadow-sm">
                <Award className="w-5 h-5" />
              </div>
              <div className="truncate">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C92336] dark:text-[#E8DCC6]">
                    {certificate.category}
                  </span>
                  <span className="text-xs text-[#6E6665] dark:text-[#A0A0A8]">•</span>
                  <span className="text-xs font-mono text-[#6E6665] dark:text-[#A0A0A8]">
                    {currentIndex + 1} of {totalCount}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#201B1C] dark:text-[#F8F8F8] truncate">
                  {certificate.title}
                </h3>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Image vs PDF View Mode Selector (when PDF exists) */}
              {isPdf && certificate.previewImage && (
                <div className="flex items-center p-0.5 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] shadow-sm">
                  <button
                    type="button"
                    onClick={() => setViewMode('image')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                      viewMode === 'image'
                        ? 'bg-[#C92336] dark:bg-[#D72638] text-white shadow-sm'
                        : 'text-[#6E6665] dark:text-[#A0A0A8] hover:text-[#C92336] dark:hover:text-[#F8F8F8]'
                    }`}
                  >
                    Image
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('pdf')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                      viewMode === 'pdf'
                        ? 'bg-[#C92336] dark:bg-[#D72638] text-white shadow-sm'
                        : 'text-[#6E6665] dark:text-[#A0A0A8] hover:text-[#C92336] dark:hover:text-[#F8F8F8]'
                    }`}
                  >
                    PDF
                  </button>
                </div>
              )}

              {/* Zoom Toggle (for images) */}
              {viewMode === 'image' && (
                <button
                  type="button"
                  onClick={toggleZoom}
                  className="hidden sm:inline-flex p-2 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#C92336] dark:text-[#D72638] hover:border-[#C92336] dark:hover:border-[#D72638] transition-colors"
                  title={zoomLevel === 1 ? "Zoom in" : "Reset zoom"}
                >
                  {zoomLevel === 1 ? <ZoomIn className="w-4 h-4" /> : <ZoomOut className="w-4 h-4" />}
                </button>
              )}

              {/* Open Original in New Tab */}
              <a
                href={certificate.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-xs font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] hover:border-[#C92336] dark:hover:border-[#D72638] transition-all shadow-sm"
                title="Open original file in new browser tab"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638]" />
                <span className="hidden sm:inline">Open PDF</span>
              </a>

              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Main Content Area */}
          <div className="relative flex-1 overflow-y-auto p-4 sm:p-6 bg-[#F5F2ED] dark:bg-[#16161B] flex flex-col items-center justify-start">
            
            {/* Previous / Next Arrow Controls */}
            {totalCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-white/90 dark:bg-[#16161B]/90 hover:bg-white dark:hover:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] shadow-lg transition-all"
                  aria-label="Previous certificate"
                  title="Previous Certificate (Left Arrow)"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-white/90 dark:bg-[#16161B]/90 hover:bg-white dark:hover:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] text-[#201B1C] dark:text-[#F8F8F8] hover:text-[#C92336] dark:hover:text-[#E8DCC6] shadow-lg transition-all"
                  aria-label="Next certificate"
                  title="Next Certificate (Right Arrow)"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Certificate Presentation Stage */}
            <div className="w-full max-w-4xl flex flex-col items-center">
              <div className="relative w-full overflow-hidden rounded-2xl bg-white dark:bg-[#16161B] border-2 border-[#DED6CE] dark:border-[#2A2A34] shadow-pantone-lg flex items-center justify-center p-2 sm:p-4">
                {viewMode === 'pdf' ? (
                  <div className="w-full h-[60vh] flex flex-col items-center justify-center">
                    <iframe
                      src={certificate.fileUrl}
                      title={certificate.title}
                      className="w-full h-full rounded-xl border border-[#DED6CE] dark:border-[#2A2A34]"
                    />
                  </div>
                ) : (
                  <div className="overflow-auto max-h-[62vh] w-full flex items-center justify-center transition-transform duration-300">
                    <img
                      src={certificate.previewImage || certificate.fileUrl}
                      alt={certificate.title}
                      style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }}
                      className="max-h-[58vh] max-w-full object-contain rounded-xl shadow-md cursor-zoom-in transition-transform duration-300"
                      onClick={toggleZoom}
                    />
                  </div>
                )}
              </div>

              {/* Metadata Details Card Below Viewer */}
              <div className="w-full mt-5 p-5 rounded-2xl bg-white dark:bg-[#1E1E24] border border-[#DED6CE] dark:border-[#2A2A34] shadow-pantone-sm">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#D8C7AD]/20 dark:bg-[#2A2A34] text-[#201B1C] dark:text-[#E8DCC6] border border-[#D8C7AD]/40 dark:border-[#2A2A34] mb-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6]" />
                      <span>{certificate.statusBadge || "Verified Milestone"}</span>
                    </div>

                    <h4 className="text-lg sm:text-xl font-extrabold text-[#201B1C] dark:text-[#F8F8F8]">
                      {certificate.title}
                    </h4>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs font-semibold">
                      <span className="flex items-center gap-1.5 text-[#C92336] dark:text-[#D72638]">
                        <Building className="w-3.5 h-3.5" />
                        {certificate.issuer}
                      </span>
                      {certificate.date && (
                        <span className="flex items-center gap-1.5 text-[#6E6665] dark:text-[#A0A0A8]">
                          <Calendar className="w-3.5 h-3.5 text-[#7E1C2A] dark:text-[#E8DCC6]" />
                          {certificate.date}
                        </span>
                      )}
                    </div>
                  </div>

                  <a
                    href={certificate.fileUrl}
                    download
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] text-white text-xs font-bold shadow-pantone-sm hover:opacity-95 transition-opacity shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Certificate</span>
                  </a>
                </div>

                <p className="mt-3 text-xs sm:text-sm text-[#6E6665] dark:text-[#A0A0A8] leading-relaxed">
                  {certificate.description}
                </p>

                {certificate.keyHighlights && certificate.keyHighlights.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[#DED6CE] dark:border-[#2A2A34]">
                    <div className="text-[11px] font-mono font-bold text-[#201B1C] dark:text-[#F8F8F8] uppercase tracking-wider mb-2">
                      Key Competencies & Highlights:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {certificate.keyHighlights.map((hl, i) => (
                        <div key={i} className="flex items-start gap-2 text-[#6E6665] dark:text-[#A0A0A8]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C92336] dark:text-[#D72638] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Bottom Bar: Thumbnails Navigation Strip */}
          {totalCount > 1 && (
            <div className="px-5 py-3 border-t border-[#DED6CE] dark:border-[#2A2A34] bg-[#ECE7E0] dark:bg-[#16161B] flex items-center justify-between overflow-x-auto gap-3">
              <span className="text-[11px] font-mono font-bold text-[#6E6665] dark:text-[#A0A0A8] shrink-0 hidden sm:inline">
                Certificates Gallery:
              </span>
              <div className="flex items-center gap-2 overflow-x-auto py-1">
                {certificates.map((cert, idx) => {
                  const isSelected = cert.id === certificate.id;
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => onSelectCertificate(cert)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
                        isSelected
                          ? 'bg-[#C92336] dark:bg-[#D72638] text-white shadow-sm border border-[#C92336] dark:border-[#D72638]'
                          : 'bg-white dark:bg-[#1E1E24] text-[#6E6665] dark:text-[#A0A0A8] hover:border-[#C92336] dark:hover:border-[#D72638] border border-[#DED6CE] dark:border-[#2A2A34]'
                      }`}
                    >
                      <span>0{idx + 1}</span>
                      <span className="hidden md:inline truncate max-w-[140px]">{cert.category}</span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-mono font-bold px-3 py-1 rounded-lg text-[#6E6665] dark:text-[#A0A0A8] hover:text-[#C92336] dark:hover:text-[#D72638] transition-colors shrink-0"
              >
                Close (ESC)
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
