import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function BlockImageSlider({ slides = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideRefs = useRef([]);
  const progressRef = useRef(null);
  const touchStartX = useRef(0);

  const currentSlide = slides[activeIndex] || slides[0];
  const durationSec = (currentSlide?.duration_ms || 4500) / 1000;

  useEffect(() => {
    if (!slides.length) return;

    slideRefs.current.forEach((el, idx) => {
      if (!el) return;
      if (idx === activeIndex) {
        gsap.killTweensOf(el);
        gsap.fromTo(
          el,
          { opacity: 0, scale: 1.05, zIndex: 2 },
          { opacity: 1, scale: 1, duration: 0.95, ease: "power3.out" }
        );
      } else {
        gsap.to(el, {
          opacity: 0,
          scale: 0.98,
          zIndex: 1,
          duration: 0.75,
          ease: "power2.out",
        });
      }
    });

    if (progressRef.current) {
      gsap.killTweensOf(progressRef.current);
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: durationSec,
          ease: "none",
          onComplete: () => {
            if (slides.length > 1) {
              setActiveIndex((prev) => (prev + 1) % slides.length);
            }
          },
        }
      );
    }
  }, [activeIndex, slides, durationSec]);

  if (!slides.length) return null;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <div
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const diff = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 45) {
          diff > 0 ? goNext() : goPrev();
        }
      }}
      className="relative w-full rounded-2xl glass-surface p-2 sm:p-2.5 overflow-hidden select-none"
    >
      <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-xl overflow-hidden bg-slate-950">
        {slides.map((slide, idx) => (
          <div
            key={slide.id || idx}
            ref={(el) => (slideRefs.current[idx] = el)}
            style={{ opacity: idx === 0 ? 1 : 0 }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={slide.image_url}
              alt={slide.title || `Slide ${idx + 1}`}
              className="w-full h-full object-cover"
              loading={idx === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/90 via-[#07090E]/20 to-transparent" />

            {(slide.title || slide.caption) && (
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 max-w-xl">
                {slide.title && (
                  <h3 className="text-base sm:text-xl font-bold text-white tracking-tight">
                    {slide.title}
                  </h3>
                )}
                {slide.caption && (
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2">
                    {slide.caption}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Slide Sebelumnya"
              className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full glass-floating items-center justify-center text-slate-200 hover:text-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Slide Berikutnya"
              className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full glass-floating items-center justify-center text-slate-200 hover:text-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/10">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Pilih slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? "w-6 bg-sky-400" : "w-1.5 bg-white/35"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute bottom-0 inset-x-0 h-[3px] bg-white/10 z-10">
          <div
            ref={progressRef}
            className="h-full bg-gradient-to-r from-cobalt to-ice origin-left"
          />
        </div>
      </div>
    </div>
  );
}
