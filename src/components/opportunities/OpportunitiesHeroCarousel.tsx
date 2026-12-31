import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import FeaturedSlideContent, { FeaturedOpportunity } from './FeaturedSlideContent';

export interface HeroSlide {
  type: string;
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    type: 'scholarship',
    image: 'https://images.unsplash.com/photo-1627556704283-452301a45fd0?auto=format&fit=crop&w=1920&q=80',
    eyebrow: 'Ufadhili wa Masomo · Scholarships',
    title: 'Soma bila wasiwasi wa ada',
    subtitle: 'Local and international scholarships for diploma, degree and masters students.',
  },
  {
    type: 'job',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1920&q=80',
    eyebrow: 'Ajira · Jobs',
    title: 'Anza kazi yako ya ndoto',
    subtitle: 'Graduate jobs and entry-level roles from trusted employers across Tanzania.',
  },
  {
    type: 'internship',
    image: 'https://images.pexels.com/photos/34708698/pexels-photo-34708698.jpeg?auto=compress&cs=tinysrgb&w=1920',
    eyebrow: 'Mafunzo kwa Vitendo · Internships',
    title: 'Pata uzoefu kabla ya kuhitimu',
    subtitle: 'Hands-on internships and attachments that build your CV while you study.',
  },
  {
    type: 'grant',
    image: 'https://images.pexels.com/photos/9301461/pexels-photo-9301461.jpeg?auto=compress&cs=tinysrgb&w=1920',
    eyebrow: 'Ruzuku · Grants & Funding',
    title: 'Geuza wazo lako kuwa biashara',
    subtitle: 'Grants, competitions and startup funding for young innovators.',
  },
  {
    type: 'field_opportunity',
    image: 'https://images.pexels.com/photos/11588042/pexels-photo-11588042.jpeg?auto=compress&cs=tinysrgb&w=1920',
    eyebrow: 'Field Work · Kazi za Uwandani',
    title: 'Jifunze ukiwa uwandani',
    subtitle: 'Field placements and research projects in agriculture, health and more.',
  },
];

const INTERVAL = 6000;

const FEATURED_IMAGES: Record<string, string> = {
  scholarship: 'https://images.unsplash.com/photo-1594750852563-5ed8e0421d40?auto=format&fit=crop&w=1920&q=80',
  job: 'https://images.pexels.com/photos/9301256/pexels-photo-9301256.jpeg?auto=compress&cs=tinysrgb&w=1920',
  internship: 'https://images.unsplash.com/photo-1541178735493-479c1a27ed24?auto=format&fit=crop&w=1920&q=80',
  grant: 'https://images.pexels.com/photos/7413908/pexels-photo-7413908.jpeg?auto=compress&cs=tinysrgb&w=1920',
  field_opportunity: 'https://images.pexels.com/photos/37345040/pexels-photo-37345040.jpeg?auto=compress&cs=tinysrgb&w=1920',
};

type Slide = HeroSlide & { key: string; featured?: FeaturedOpportunity };

interface Props {
  counts: Record<string, number>;
  onExplore: (type: string) => void;
  featured?: FeaturedOpportunity | null;
  children?: React.ReactNode;
}

const OpportunitiesHeroCarousel = ({ counts, onExplore, featured, children }: Props) => {
  const slides = useMemo<Slide[]>(() => {
    const base = HERO_SLIDES.map((s) => ({ ...s, key: s.type }));
    if (!featured) return base;
    return [
      {
        key: 'featured',
        type: featured.type,
        image: FEATURED_IMAGES[featured.type] || HERO_SLIDES[0].image,
        eyebrow: 'Featured',
        title: featured.title,
        subtitle: featured.description,
        featured,
      },
      ...base,
    ];
  }, [featured]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;
  const go = useCallback((i: number) => setIndex((i + total) % total), [total]);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  const slide = slides[index];

  return (
    <section
      data-testid="opportunities-hero-carousel"
      className="relative isolate overflow-hidden bg-slate-950 text-white min-h-[40vh] sm:min-h-[50vh] lg:min-h-[55vh] rounded-b-[2rem] sm:rounded-b-[3rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={slide.image}
          src={slide.image}
          alt={slide.eyebrow}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: 'linear' } }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-slate-950/90 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 lg:pt-28 pb-6 sm:pb-8 flex flex-col min-h-[inherit]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.key}
            className="max-w-2xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {slide.featured ? <FeaturedSlideContent opp={slide.featured} /> : (<>
            <p data-testid="hero-slide-eyebrow" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-md border border-white/15">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              {slide.eyebrow}
            </p>
            <h1 data-testid="hero-slide-title" className="mt-5 !text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight drop-shadow-lg">
              {slide.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg !text-white/85 max-w-xl">{slide.subtitle}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                data-testid="hero-slide-explore-btn"
                onClick={() => onExplore(slide.type)}
                className="group inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-amber-300"
              >
                Tazama fursa {counts[slide.type] ? `(${counts[slide.type]})` : ''}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <span className="text-sm text-white/70">
                {counts.all} opportunities available
              </span>
            </div>
            </>)}
          </motion.div>
        </AnimatePresence>

        <div className="mt-auto pt-10">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2" data-testid="hero-carousel-dots">
              {slides.map((s, i) => (
                <button
                  key={s.key}
                  data-testid={`hero-dot-${s.key}`}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => go(i)}
                  className={`relative h-1.5 overflow-hidden rounded-full bg-white/25 transition-[width] duration-300 ${i === index ? 'w-12' : 'w-6 hover:bg-white/40'}`}
                >
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-y-0 left-0 bg-amber-400"
                      initial={{ width: paused ? '100%' : '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: paused ? 0 : INTERVAL / 1000, ease: 'linear' }}
                    />
                  )}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button data-testid="hero-prev-btn" aria-label="Previous slide" onClick={() => go(index - 1)} className="rounded-full border border-white/25 bg-white/10 p-2.5 backdrop-blur-md transition-colors hover:bg-white/25">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button data-testid="hero-next-btn" aria-label="Next slide" onClick={() => go(index + 1)} className="rounded-full border border-white/25 bg-white/10 p-2.5 backdrop-blur-md transition-colors hover:bg-white/25">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
};

export default OpportunitiesHeroCarousel;
