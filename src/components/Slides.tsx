import { useState, useEffect } from "react";
import { slidesData } from "../data";
import type { SlideItem } from "../types";

interface Props {
  isPremium: boolean;
  onUpgrade: () => void;
}

export function Slides({ isPremium, onUpgrade }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slidesData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide: SlideItem = slidesData[currentIndex] || slidesData[0]!;
  const isLocked = slide.premiumOnly && !isPremium;

  return (
    <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl transition-all duration-500">
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgGradient} opacity-30 transition-all duration-700`} />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />

      <div className="relative p-6 md:p-10 flex flex-col justify-between min-h-[300px]">
        {/* Top bar of the slide */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <span className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-black tracking-wider text-white">
            {slide.tag}
          </span>

          <div className="flex items-center gap-1.5">
            {slidesData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-white opacity-100"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Content of the slide */}
        <div className={`grid md:grid-cols-3 gap-6 items-center transition-all duration-300 ${isLocked ? "blur-[4px] select-none pointer-events-none" : ""}`}>
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              {slide.title}
            </h3>
            <div className="text-lg font-bold text-emerald-300 flex items-center gap-2">
              <span>⚽</span>
              <span>{slide.match}</span>
            </div>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">
              {slide.description}
            </p>
          </div>

          {/* Odds & Tip Highlights */}
          <div className="bg-slate-950/60 backdrop-blur-xl border border-white/15 rounded-2xl p-6 text-center shadow-inner flex flex-col justify-center items-center space-y-3">
            <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">Recommended AI Tip</div>
            <div className="text-3xl font-extrabold text-white bg-white/10 px-6 py-2 rounded-xl border border-white/20">
              {slide.tip}
            </div>
            <div className="flex items-center justify-around w-full border-t border-white/10 pt-3 mt-3 text-xs">
              <div>
                <span className="text-slate-400 block">Odds</span>
                <span className="font-black text-amber-400 text-base">@{slide.odds.toFixed(2)}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Confidence</span>
                <span className="font-black text-emerald-400 text-base">{slide.confidence}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lock Overlay for Premium Slides */}
        {isLocked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/70 backdrop-blur-md rounded-3xl p-6 text-center z-20">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-xl shadow-orange-500/20 animate-bounce">
              🔒
            </div>
            <h4 className="text-2xl font-black text-white mb-2">Premium AI Accumulator Slide</h4>
            <p className="text-sm text-slate-300 max-w-md mb-6 leading-relaxed">
              Unlock exclusive high-yield accumulator slides, VIP predictions and instant value bot alerts.
            </p>
            <button
              onClick={onUpgrade}
              className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black px-8 py-3.5 rounded-xl shadow-lg hover:scale-105 transition-all"
            >
              Unlock Premium Now ⭐
            </button>
          </div>
        )}

        {/* Slide navigation controls */}
        <div className="absolute top-1/2 -translate-y-1/2 left-3 right-3 flex justify-between pointer-events-none hidden sm:flex">
          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + slidesData.length) % slidesData.length)}
            className="pointer-events-auto w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 border border-white/20 flex items-center justify-center text-white backdrop-blur transition hover:scale-110"
            aria-label="Previous slide"
          >
            ←
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % slidesData.length)}
            className="pointer-events-auto w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 border border-white/20 flex items-center justify-center text-white backdrop-blur transition hover:scale-110"
            aria-label="Next slide"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
