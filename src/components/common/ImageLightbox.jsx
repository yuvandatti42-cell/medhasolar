import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';

/**
 * Full-View Uncropped Image Lightbox Modal
 * Shared between the home showcase slider and the dedicated Gallery page.
 */
export default function ImageLightbox({ items, activeIndex, onChangeIndex, onClose }) {
  const touchStartXRef = useRef(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const activeItem = items[activeIndex];
  const showPrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const showNext = () => onChangeIndex((activeIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Full view: ${activeItem.tag}`}
      className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-md flex flex-col items-center justify-between p-3 sm:p-6"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="w-full max-w-5xl flex items-center justify-between gap-3 text-white pt-1"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-bold tracking-tight truncate">{activeItem.tag}</p>
          <p className="text-[11px] text-slate-400">
            {activeIndex + 1} / {items.length}
            {activeItem.location ? ` • ${activeItem.location}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close full view"
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-medha-orange border border-white/20 text-white flex items-center justify-center transition-colors shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Center Uncropped Image/Video + Navigation */}
      <div
        className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-3 min-h-0"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          if (e.target.closest('video')) {
            touchStartXRef.current = null;
            return;
          }
          touchStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartXRef.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
          const diff = endX - touchStartXRef.current;
          touchStartXRef.current = null;
          if (Math.abs(diff) > 45) {
            if (diff > 0) showPrev();
            else showNext();
          }
        }}
      >
        <button
          type="button"
          onClick={showPrev}
          aria-label="Previous item"
          className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-medha-orange border border-white/20 text-white items-center justify-center transition-colors mr-3 shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {activeItem.mediaType === 'video' ? (
          <video
            key={activeItem.src}
            src={activeItem.src}
            poster={activeItem.poster}
            controls
            autoPlay
            playsInline
            className="max-w-full max-h-[72vh] w-auto h-auto rounded-xl shadow-2xl bg-black"
          />
        ) : (
          <img
            src={activeItem.src}
            alt={activeItem.alt}
            className="max-w-full max-h-[72vh] w-auto h-auto object-contain rounded-xl shadow-2xl select-none"
          />
        )}

        <button
          type="button"
          onClick={showNext}
          aria-label="Next item"
          className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-medha-orange border border-white/20 text-white items-center justify-center transition-colors ml-3 shrink-0"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Mobile Controls + Thumbnail Strip */}
      <div
        className="w-full max-w-3xl flex flex-col items-center gap-3 pb-1"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex sm:hidden items-center gap-4">
          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous photo"
            className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-medha-orange border border-white/20 text-white text-xs font-semibold flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next photo"
            className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-medha-orange border border-white/20 text-white text-xs font-semibold flex items-center gap-1"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto max-w-full px-1 py-1">
          {items.map((thumb, idx) => (
            <button
              key={`${thumb.id || thumb.src}-${idx}`}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={`View ${thumb.tag}`}
              className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 bg-slate-900 ${
                idx === activeIndex
                  ? 'border-medha-orange scale-105 opacity-100'
                  : 'border-white/25 opacity-60 hover:opacity-100'
              }`}
            >
              {thumb.mediaType === 'video' ? (
                <>
                  <video src={thumb.src} muted preload="metadata" className="w-full h-full object-cover" />
                  <span className="absolute inset-0 bg-black/35 flex items-center justify-center text-white">
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </span>
                </>
              ) : (
                <img src={thumb.src} alt={thumb.tag} className="w-full h-full object-cover" loading="lazy" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
