import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/gymData';
import { SafeImage } from './SafeImage';

type GalleryFilter = 'All' | GalleryPhoto['category'];

const GALLERY_CATEGORIES: GalleryFilter[] = [
  'All',
  'Gym Interior',
  'Weight Training',
  'Cardio & Functional',
  'Club & Entrance',
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    selectedCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visiblePhotos.length));
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#080808] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A1F] mb-3">
              Inside The Club
            </p>
            <h2 className="font-display font-extrabold uppercase text-white text-4xl sm:text-5xl tracking-tight text-balance">
              PHOTO GALLERY
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#151515] border border-white/10 rounded-sm self-start lg:self-auto"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF5A1F] ${
                    isActive
                      ? 'bg-[#FF5A1F] text-white'
                      : 'text-[#BDBDBD] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visiblePhotos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${photo.title} in full size`}
              className={`group relative overflow-hidden rounded-sm border border-white/10 hover:border-[#FF5A1F] bg-[#151515] text-left focus-visible:outline-2 focus-visible:outline-[#FF5A1F] ${
                photo.featured && selectedCategory === 'All'
                  ? 'sm:col-span-2 aspect-[16/10] sm:aspect-auto sm:min-h-[300px]'
                  : 'aspect-[4/3]'
              }`}
            >
              <SafeImage
                src={photo.image}
                alt={photo.imageAlt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"
              />

              <div className="absolute top-3 right-3 w-9 h-9 rounded-sm bg-[#080808]/80 border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] font-medium text-[#FF5A1F] mb-0.5">{photo.category}</p>
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                  {photo.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#151515] border border-white/15 rounded-sm overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <p className="text-xs text-[#FF5A1F] font-medium">{activePhoto.category}</p>
                <h3 className="font-display text-xl font-bold uppercase text-white">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="w-10 h-10 rounded-sm border border-white/15 flex items-center justify-center text-white hover:text-[#FF5A1F] hover:border-[#FF5A1F] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#080808] max-h-[70vh] flex items-center justify-center overflow-hidden">
              <SafeImage
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                className="w-full max-h-[70vh] object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#080808]/85 border border-white/20 flex items-center justify-center text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#080808]/85 border border-white/20 flex items-center justify-center text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 border-t border-white/10 flex items-center justify-between gap-4 text-xs text-[#BDBDBD]">
              <p>{activePhoto.caption}</p>
              <span className="tabular-nums shrink-0">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
