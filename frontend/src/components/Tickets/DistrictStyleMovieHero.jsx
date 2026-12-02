import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Ticket as TicketIcon, Star, Play, ChevronLeft, ChevronRight,
  Clock, Sparkles, X
} from 'lucide-react';
import { MOCK_MOVIES } from '../../data/mockTicketData';

export default function DistrictStyleMovieHero({ selectedCity = 'Coimbatore', movies = MOCK_MOVIES }) {
  const spotlightMovies = (movies && movies.length > 0 ? movies : MOCK_MOVIES).slice(0, 5);
  const [[activeIndex, direction], setSlideState] = useState([0, 1]);
  const [isPaused, setIsPaused] = useState(false);
  const [trailerMovie, setTrailerMovie] = useState(null);

  useEffect(() => {
    if (isPaused || trailerMovie || spotlightMovies.length <= 1) return;
    const timer = setInterval(() => {
      setSlideState(([prev]) => [(prev + 1) % spotlightMovies.length, 1]);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, trailerMovie, spotlightMovies.length]);

  const safeIndex = activeIndex % spotlightMovies.length;
  const activeMovie = spotlightMovies[safeIndex];
  const nextIndex = (safeIndex + 1) % spotlightMovies.length;
  const nextMovie = spotlightMovies[nextIndex];

  const handlePrev = () => {
    setSlideState(([prev]) => [prev === 0 ? spotlightMovies.length - 1 : prev - 1, -1]);
  };

  const handleNext = () => {
    setSlideState(([prev]) => [(prev + 1) % spotlightMovies.length, 1]);
  };

  const slideVariants = {
    enter: (dir) => ({
      opacity: 0,
      x: dir > 0 ? 110 : -110,
      scale: 0.98
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir > 0 ? -110 : 110,
      scale: 0.98
    })
  };

  return (
    <>
      <section
        className="bg-gradient-to-b from-[#fff3e6] via-[#fdfaf6] to-[#fdfaf6] pt-5 pb-7 border-b border-orange-100/80"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[28px] overflow-hidden border border-orange-200/90 bg-white shadow-[0_24px_60px_-18px_rgba(247,110,40,0.2)]">
            {/* Ambient Blurred Backdrop Layer (Warm Light Frost Blend — Zero Black Theme) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeMovie.id + '-bg'}
                  src={activeMovie.backdrop || activeMovie.poster}
                  alt=""
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 0.34, scale: 1.12 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="w-full h-full object-cover blur-2xl saturate-150"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/images/cinematic_backdrop_1_1780401309164.png';
                  }}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-br from-[#fffaf5]/92 via-[#fff4e9]/84 to-[#ffe5cf]/90" />
              <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#f76e28]/12 blur-3xl" />
              <div className="absolute -left-20 -bottom-24 w-72 h-72 rounded-full bg-amber-300/20 blur-3xl" />
            </div>

            {/* Spotlight Content Grid */}
            <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-8 sm:py-10 min-h-[420px] sm:min-h-[470px] flex items-center overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeMovie.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center"
                >
                  {/* Left: Editorial Metadata & Conversion Actions */}
                  <div className="lg:col-span-6 space-y-4 text-left order-2 lg:order-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f76e28] text-white text-[10px] font-black uppercase tracking-widest shadow-xs">
                        <Sparkles size={11} />
                        Spotlight • In {selectedCity}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 border border-orange-200 text-stone-900 text-xs font-black shadow-2xs">
                        <Star size={12} className="fill-amber-400 text-amber-400" />
                        {activeMovie.rating}/10
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white/85 border border-stone-200 text-stone-700 text-[11px] font-extrabold">
                        {activeMovie.certificate || 'UA16+'}
                      </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-stone-950 leading-[1.08]">
                      {activeMovie.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-bold text-stone-700">
                      <span className="text-[#de5713]">{activeMovie.language}</span>
                      <span className="text-stone-300">•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} className="text-[#f76e28]" />
                        {activeMovie.duration}
                      </span>
                      <span className="text-stone-300">•</span>
                      <span>
                        {Array.isArray(activeMovie.genre)
                          ? activeMovie.genre.slice(0, 3).join(', ')
                          : activeMovie.genre}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-xl line-clamp-2">
                      {activeMovie.description || activeMovie.synopsis}
                    </p>

                    {/* Format Badges */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {(activeMovie.formats || ['2D', 'IMAX 2D', 'DOLBY ATMOS']).slice(0, 4).map((fmt) => (
                        <span
                          key={fmt}
                          className="px-2.5 py-1 rounded-lg bg-white/90 border border-orange-200/80 text-stone-800 text-[10px] font-black uppercase tracking-wider shadow-2xs"
                        >
                          {fmt}
                        </span>
                      ))}
                    </div>

                    {/* Primary & Secondary CTAs */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        to={`/tickets/movie/${activeMovie.id}`}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#f76e28] hover:bg-[#de5713] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-orange-500/25 transition-all hover:scale-[1.02]"
                      >
                        <TicketIcon size={16} />
                        <span>Book Tickets</span>
                      </Link>

                      {activeMovie.trailer_url && (
                        <button
                          type="button"
                          onClick={() => setTrailerMovie(activeMovie)}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/95 hover:bg-white text-stone-900 hover:text-[#f76e28] border border-stone-200 hover:border-orange-300 font-bold text-xs sm:text-sm shadow-xs transition-all cursor-pointer"
                        >
                          <Play size={14} className="fill-current text-[#f76e28]" />
                          <span>Watch Trailer</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Right: Larger Focal 2:3 Poster Showcase + Peeking Next-Up Card */}
                  <div className="lg:col-span-6 flex items-center justify-center lg:justify-end gap-5 order-1 lg:order-2">
                    {/* Main Active Poster (Larger Portrait Scale) */}
                    <Link
                      to={`/tickets/movie/${activeMovie.id}`}
                      className="relative w-[240px] sm:w-[290px] md:w-[320px] lg:w-[345px] aspect-[2/3] rounded-2xl overflow-hidden border-4 border-white shadow-[0_28px_56px_-14px_rgba(140,50,7,0.34)] group shrink-0 bg-stone-100 block"
                    >
                      <img
                        src={activeMovie.poster}
                        alt={activeMovie.title}
                        loading="eager"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/images/real/poster_1.jpg';
                        }}
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#f76e28] text-white text-[10px] font-black uppercase tracking-wider shadow-xs">
                        {activeMovie.formats?.[1] || activeMovie.formats?.[0] || 'IMAX'}
                      </div>
                      {activeMovie.bookedCount && (
                        <div className="absolute bottom-3 inset-x-3 px-3 py-1.5 rounded-lg bg-white/94 backdrop-blur-xs text-stone-900 text-[11px] font-black text-center shadow-xs">
                          {activeMovie.bookedCount}
                        </div>
                      )}
                    </Link>

                    {/* Next-Up Peeking Card */}
                    {spotlightMovies.length > 1 && (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="hidden xl:flex flex-col items-start w-[175px] p-2.5 rounded-2xl bg-white/85 hover:bg-white border border-orange-200/80 shadow-md transition-all hover:scale-[1.03] cursor-pointer text-left shrink-0 group"
                        title={`Next: ${nextMovie.title}`}
                      >
                        <div className="w-full aspect-[2/3] rounded-xl overflow-hidden bg-stone-100 mb-2.5 relative">
                          <img
                            src={nextMovie.poster}
                            alt={nextMovie.title}
                            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                          />
                          <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 text-[#f76e28] flex items-center justify-center shadow-xs">
                            <ChevronRight size={15} />
                          </span>
                        </div>
                        <span className="text-[9px] font-black uppercase tracking-widest text-[#f76e28]">
                          Up Next
                        </span>
                        <span className="text-xs font-black text-stone-900 truncate w-full">
                          {nextMovie.title}
                        </span>
                      </button>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Subtle Edge Arrow Navigation */}
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-stone-200 hover:border-[#f76e28] text-stone-800 hover:text-[#f76e28] flex items-center justify-center shadow-md z-20 cursor-pointer transition-all"
              aria-label="Previous spotlight movie"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-stone-200 hover:border-[#f76e28] text-stone-800 hover:text-[#f76e28] flex items-center justify-center shadow-md z-20 cursor-pointer transition-all"
              aria-label="Next spotlight movie"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Inline Trailer Modal */}
      {trailerMovie && (
        <div
          className="fixed inset-0 z-[120] bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setTrailerMovie(null)}
        >
          <div
            className="w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-orange-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-stone-200 flex items-center justify-between bg-[#fdfaf6]">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#f76e28] block">
                  Official Trailer
                </span>
                <h3 className="text-sm sm:text-base font-black text-stone-900">{trailerMovie.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to={`/tickets/movie/${trailerMovie.id}`}
                  className="px-4 py-1.5 rounded-full bg-[#f76e28] hover:bg-[#de5713] text-white text-xs font-black uppercase tracking-wider"
                >
                  Book Tickets
                </Link>
                <button
                  type="button"
                  onClick={() => setTrailerMovie(null)}
                  className="p-1.5 rounded-full hover:bg-stone-200 text-stone-600 cursor-pointer"
                  aria-label="Close trailer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="aspect-video w-full bg-stone-900">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${trailerMovie.trailer_url}?autoplay=1`}
                title={`${trailerMovie.title} Trailer`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
