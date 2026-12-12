import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Film, Images, MapPin, Maximize2, Play } from 'lucide-react';
import { SHOWCASE_GALLERY_ITEMS } from '../data/showcaseGallery';
import { COMPANY_INFO } from '../data/companyInfo';
import ImageLightbox from './common/ImageLightbox';

const MEDIA_FILTERS = ['All', 'Images', 'Videos'];

/**
 * Dedicated Installation & Work Gallery Page
 * Extension view for "Why Choose Medha Enterprises", accessible from the Navbar or "Tap for More".
 */
export default function GalleryPage({ onBackHome, onNavigateHomeSection }) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeMediaIndex, setActiveMediaIndex] = useState(null);

  const counts = useMemo(() => {
    const images = SHOWCASE_GALLERY_ITEMS.filter((item) => item.mediaType !== 'video').length;
    const videos = SHOWCASE_GALLERY_ITEMS.filter((item) => item.mediaType === 'video').length;
    return { all: SHOWCASE_GALLERY_ITEMS.length, images, videos };
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedFilter === 'Images') {
      return SHOWCASE_GALLERY_ITEMS.filter((item) => item.mediaType !== 'video');
    }
    if (selectedFilter === 'Videos') {
      return SHOWCASE_GALLERY_ITEMS.filter((item) => item.mediaType === 'video');
    }
    return SHOWCASE_GALLERY_ITEMS;
  }, [selectedFilter]);

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
    setActiveMediaIndex(null);
  };

  return (
    <div className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 min-h-screen flex flex-col">
      {/* Bright Sky & Clouds Background matching LoadingScreen & TeamSection */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <img
          src="/images/hero/hero-bright-clouds.jpg"
          alt=""
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/45 to-white/75 backdrop-blur-[1px]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at top center, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.18) 65%, rgba(255,255,255,0.45) 100%)',
          }}
        />
      </div>

      <div className="section-container max-w-6xl flex-1 relative z-10">
        {/* Top Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white border border-white/80 text-medha-navy text-xs sm:text-sm font-semibold shadow-xs transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-medha-orange" />
            <span>Back to Home</span>
          </button>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-medha-orange/25 text-[11px] font-bold uppercase tracking-wider text-medha-orange shadow-xs">
            <Images className="w-3.5 h-3.5" />
            <span>
              {counts.images} Photos{counts.videos > 0 ? ` • ${counts.videos} Videos` : ''}
            </span>
          </span>
        </div>

        {/* Hero Header */}
        <div className="max-w-3xl mb-7 sm:mb-9">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-medha-blue mb-2">
            Why Choose Medha Enterprises • Project Showcase
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-medha-navy tracking-tight leading-tight">
            Real Installations Across{' '}
            <span className="text-medha-orange">{COMPANY_INFO.location.city}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-700 mt-3 leading-relaxed max-w-2xl">
            Explore completed rooftop mounting structures, neat inverter &amp; ACDB/DCDB protection assemblies, and site installation videos delivered by Medha Enterprises. Tap any item to inspect or play in full view.
          </p>
        </div>

        {/* Media Filter Pills: All, Images, Videos only */}
        <div className="flex flex-wrap items-center gap-2 mb-7 sm:mb-9">
          {MEDIA_FILTERS.map((filter) => {
            const isSelected = selectedFilter === filter;
            const badgeCount =
              filter === 'All' ? counts.all : filter === 'Images' ? counts.images : counts.videos;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterChange(filter)}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all shadow-xs ${
                  isSelected
                    ? 'bg-medha-navy text-white border-medha-navy'
                    : 'bg-white/90 text-slate-700 border-white/80 hover:bg-white hover:border-medha-orange/50 hover:text-medha-navy'
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {badgeCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive Media Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-medha-light/60 p-10 text-center">
            <Film className="w-8 h-8 text-medha-orange mx-auto mb-2.5" />
            <p className="text-sm font-bold text-medha-navy">Videos Coming Soon</p>
            <p className="text-xs text-slate-500 mt-1">
              More site walkthrough clips will appear here shortly.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredItems.map((item, idx) => {
              const isVideo = item.mediaType === 'video';
              return (
                <button
                  key={item.id || item.src}
                  type="button"
                  onClick={() => setActiveMediaIndex(idx)}
                  aria-label={`${isVideo ? 'Play video' : 'Open full view of'} ${item.tag}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-subtle hover:shadow-premium hover:border-medha-orange/40 transition-all duration-300 flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-medha-orange"
                >
                  <div className="relative w-full aspect-[4/3] bg-slate-900 overflow-hidden">
                    {isVideo ? (
                      <>
                        <video
                          src={item.src}
                          poster={item.poster}
                          muted
                          playsInline
                          preload="metadata"
                          className={`w-full h-full ${item.imgClass || 'object-cover object-center'} group-hover:scale-105 transition-transform duration-500`}
                        />
                        <span className="absolute inset-0 bg-slate-950/25 group-hover:bg-slate-950/15 transition-colors flex items-center justify-center">
                          <span className="w-12 h-12 rounded-full bg-medha-orange text-white shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </span>
                      </>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.alt}
                        className={`w-full h-full ${item.imgClass} group-hover:scale-105 transition-transform duration-500`}
                        loading="lazy"
                      />
                    )}

                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200/70 text-[10px] font-bold uppercase tracking-wider text-medha-navy shadow-xs">
                      {isVideo ? 'Video' : 'Image'}
                    </span>

                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900/60 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-medha-orange transition-all duration-200">
                      {isVideo ? <Play className="w-3.5 h-3.5 fill-current" /> : <Maximize2 className="w-3.5 h-3.5" />}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex items-center justify-between gap-3 w-full">
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-bold text-medha-navy truncate">
                        {item.tag}
                      </h2>
                      {item.location && (
                        <p className="inline-flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                          <MapPin className="w-3 h-3 text-medha-orange shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </p>
                      )}
                    </div>
                    <span className="text-[11px] font-bold text-medha-orange shrink-0 group-hover:translate-x-0.5 transition-transform">
                      {isVideo ? 'Watch →' : 'Full View →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Bottom Conversion Banner */}
        <div className="mt-12 sm:mt-16 rounded-3xl bg-medha-ink text-white p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-floating">
          <div className="max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-wider text-medha-amber mb-3">
              Free Site Inspection • Tirupati
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Want a Custom Solar Setup Like These for Your Property?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
              Backed by 10+ years of experience, 100+ house installations, and 10+ commercial &amp; institutional solar setups.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateHomeSection('#calculator')}
              className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Savings Calculator
            </button>
            <button
              type="button"
              onClick={() => onNavigateHomeSection('#contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-medha-orange hover:bg-medha-amber hover:text-medha-ink text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-View Uncropped Lightbox */}
      <ImageLightbox
        items={filteredItems}
        activeIndex={activeMediaIndex}
        onChangeIndex={setActiveMediaIndex}
        onClose={() => setActiveMediaIndex(null)}
      />
    </div>
  );
}
