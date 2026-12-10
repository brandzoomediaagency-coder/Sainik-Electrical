'use client';

import { useState, useRef, useEffect } from 'react';
import { Sun, MessageCircle, Phone, ShieldCheck, Zap, ArrowRight, MapPin, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { businessConfig, getWhatsAppUrl, getPhoneCallUrl } from '@/config/business';
import EnquireButton from './EnquireButton';

export default function Hero() {
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const featuredVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const playSafe = (el: HTMLVideoElement | null) => {
      if (!el) return;
      el.muted = true;
      el.defaultMuted = true;
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay was blocked; resume on the next genuine scroll/touch
          // gesture only. Deliberately not listening for 'click' here —
          // that would resume playback on literally any button press
          // elsewhere on the page (e.g. opening the enquiry modal),
          // causing a surprising, unrelated visual change at that moment.
          const onUserInteract = () => {
            el.play().catch(() => {});
            window.removeEventListener('touchstart', onUserInteract);
            window.removeEventListener('scroll', onUserInteract);
          };
          window.addEventListener('touchstart', onUserInteract, { passive: true, once: true });
          window.addEventListener('scroll', onUserInteract, { passive: true, once: true });
        });
      }
    };

    playSafe(bgVideoRef.current);
    playSafe(featuredVideoRef.current);
  }, []);

  const togglePlay = () => {
    if (!featuredVideoRef.current) return;
    if (isPlaying) {
      featuredVideoRef.current.pause();
      setIsPlaying(false);
    } else {
      featuredVideoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!featuredVideoRef.current) return;
    const newMuted = !isMuted;
    featuredVideoRef.current.muted = newMuted;
    setIsMuted(newMuted);
  };

  return (
    <section
      aria-label={`Welcome to ${businessConfig.name}`}
      className="relative overflow-hidden bg-slate-950 pt-6 pb-14 lg:pt-16 lg:pb-24 text-white"
    >
      {/* Background Cinematic Solar Video Header with Scrim */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <video
          ref={bgVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/videos/12842821-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover opacity-60 lg:opacity-65 filter contrast-110 brightness-95"
        >
          <source src="/videos/12842821_3840_2160_30fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
        <div className="absolute top-0 right-0 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-brand-blue-600/15 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-brand-gold/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 self-start rounded-full bg-slate-800/90 border border-slate-700/80 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-slate-200 backdrop-blur-md mb-4 sm:mb-6">
              <Sun className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
              <span className="font-bold text-brand-gold">Established {businessConfig.establishedYear}</span>
              <span className="text-slate-400" aria-hidden="true">|</span>
              <span className="text-slate-300 truncate">Solar &amp; Electrical Solutions</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Power Your Future with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue-500 via-brand-gold to-amber-300">
                Smarter Solar Energy
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Discover reliable solar energy and electrical solutions from{' '}
              <strong className="text-white font-semibold">{businessConfig.name}</strong>. From understanding your
              rooftop requirements to installation and net-metering assistance, get professional guidance for your
              solar journey.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
              <EnquireButton
                contextLabel="Free Solar Consultation"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-brand-green px-7 py-4 text-base font-bold text-white shadow-lg shadow-emerald-950/40 transition-all hover:bg-brand-green-800 hover:scale-[1.02] focus-visible:outline-white"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>GET A FREE SOLAR CONSULTATION</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </EnquireButton>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl border-2 border-slate-700 bg-slate-800/80 px-6 py-4 text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-slate-700 hover:border-slate-600 focus-visible:outline-amber-400"
              >
                <Phone className="h-5 w-5 text-brand-gold" aria-hidden="true" />
                <span>WHATSAPP US</span>
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 border-t border-slate-800 pt-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-green-500/10 text-brand-green-400">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-white block">MNRE Empanelled*</span>
                  <span className="text-slate-400">*As informed by the business</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue-500/10 text-brand-blue-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-white block">3 Office Locations</span>
                  <span className="text-slate-400">West Bengal &middot; UP &middot; Bihar</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-gold/10 text-brand-gold">
                  <Zap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-white block">Fast Response</span>
                  <span className="text-slate-400">Call or WhatsApp Anytime</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual - Video Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-2xl bg-gradient-to-tr from-brand-blue-600/40 via-slate-700 to-brand-gold/40 p-1 shadow-2xl">
                <div className="relative overflow-hidden rounded-xl bg-slate-950 aspect-[4/3] group">
                  <video
                    ref={featuredVideoRef}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    poster="/videos/header-video-poster.jpg"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  >
                    <source src="/videos/2249554-uhd_3840_2160_24fps.mp4" type="video/mp4" />
                  </video>

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/30 pointer-events-none" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-auto">
                    <div className="bg-slate-900/90 backdrop-blur-md rounded-lg px-3 py-1.5 border border-slate-700/80 text-[11px] font-semibold text-brand-gold flex items-center gap-1.5 shadow-md">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue-500"></span>
                      </span>
                      <span>Solar Installation Showcase</span>
                    </div>

                    <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md rounded-lg p-1 border border-slate-700/70 shadow-md">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="h-7 w-7 rounded-md bg-slate-800 text-white flex items-center justify-center hover:bg-slate-700 transition-colors focus-visible:outline-white"
                        aria-label={isPlaying ? 'Pause header video' : 'Play header video'}
                      >
                        {isPlaying ? (
                          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={toggleMute}
                        className="h-7 w-7 rounded-md bg-slate-800 text-white flex items-center justify-center hover:bg-slate-700 transition-colors focus-visible:outline-white"
                        aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
                      >
                        {isMuted ? (
                          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 bg-slate-900/95 backdrop-blur-md rounded-lg p-3 border border-slate-800 text-xs flex items-center justify-between shadow-lg">
                    <div>
                      <p className="font-bold text-white text-sm">{businessConfig.name}</p>
                      <p className="text-slate-300 text-[11px]">Solar energy &amp; electrical solutions</p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block rounded bg-brand-green-500/20 text-brand-green-300 px-2 py-0.5 font-bold text-[10px]">
                        SOLAR READY
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-4 sm:-bottom-6 sm:-left-6 hidden sm:flex items-center gap-3 rounded-xl bg-white p-3.5 shadow-xl text-slate-900 border border-slate-100">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-gold text-slate-950 font-bold">
                  <Sun className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">On-Grid &middot; Off-Grid &middot; Hybrid</p>
                  <p className="text-[11px] text-slate-600">Waaree &middot; Vikram &middot; Tata &middot; Adani</p>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-2 rounded-xl bg-brand-green px-3.5 py-2 text-white shadow-xl text-xs font-semibold">
                <span className="h-2 w-2 rounded-full bg-brand-green-300 animate-pulse" />
                <span>Net-Metering Ready Solar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
