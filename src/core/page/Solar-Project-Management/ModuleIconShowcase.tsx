'use client';

import { useEffect, useRef, useState } from 'react';
import {
  LucideIcon,
  Globe,
  Users,
  ClipboardList,
  FileText,
  Package,
  DollarSign,
  FolderOpen,
  BarChart3,
  Headphones,
  Ruler,
  Cpu,
  Monitor,
  Box,
  Contact,
  Ticket,
  SunMedium,
  Languages,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';

type ShowcaseModule = {
  icon: LucideIcon;
  title: string;
  color: string;
};

const modules: ShowcaseModule[] = [
  { icon: Globe, title: 'Lead Capture', color: '#0ea5e9' },
  { icon: Users, title: 'CRM & Sales', color: '#ea580c' },
  { icon: Ruler, title: 'Site Surveys', color: '#059669' },
  { icon: Box, title: 'Solar Design', color: '#7c3aed' },
  { icon: FileText, title: 'Proposals', color: '#6d28d9' },
  { icon: ClipboardList, title: 'Projects', color: '#e11d48' },
  { icon: Package, title: 'Inventory', color: '#d97706' },
  { icon: ShoppingCart, title: 'Procurement', color: '#c2410c' },
  { icon: Contact, title: 'Customers', color: '#0891b2' },
  { icon: Ticket, title: 'Teams', color: '#be123c' },
  { icon: Monitor, title: 'RMS', color: '#4f46e5' },
  { icon: FolderOpen, title: 'Documents', color: '#4338ca' },
  { icon: SunMedium, title: 'Surya Ghar', color: '#ca8a04' },
  { icon: DollarSign, title: 'Finance', color: '#16a34a' },
  { icon: Cpu, title: 'Portals', color: '#ea580c' },
  { icon: Languages, title: 'Help & Lang', color: '#0284c7' },
  { icon: BarChart3, title: 'Analytics', color: '#0d9488' },
  { icon: Headphones, title: 'QC Control', color: '#db2777' },
];

/** Override globals.css button { px-6 py-3 } */
const navBtnClass =
  'module-showcase-nav inline-flex !h-10 !w-10 !min-w-10 !shrink-0 !items-center !justify-center !rounded-full !border !border-slate-200 !bg-white !p-0 !px-0 !py-0 !text-slate-700 shadow-sm transition-all hover:!border-orange-300 hover:!bg-orange-50 hover:!text-orange-600 active:scale-95 [&>svg]:!h-5 [&>svg]:!w-5 [&>svg]:!text-current';

const moduleCardBtnClass =
  'group flex w-full flex-col items-center gap-3 !rounded-2xl !px-2 !py-4 !text-inherit shadow-none transition-all duration-500 sm:!py-5';

export default function ModuleIconShowcase() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const id = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % modules.length;
        const swiper = swiperRef.current;
        if (swiper) {
          const perView = Math.round(Number(swiper.params.slidesPerView) || 6);
          if (next % perView === 0) {
            swiper.slideTo(next);
          } else if (next < prev) {
            swiper.slideTo(0);
          }
        }
        return next;
      });
    }, 1300);

    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      id="module-showcase"
      className="relative overflow-hidden bg-[#f8fafc] py-12 sm:py-16 md:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.08),transparent_55%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:mb-10 md:flex-row md:items-end">
          <div className="text-center md:text-left">
            <span className="mb-3 inline-flex rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold tracking-wide !text-orange-600">
              MODULE SHOWCASE
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight !text-slate-900 sm:text-3xl md:text-4xl">
              Platform modules at a glance
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous modules"
              className={navBtnClass}
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next modules"
              className={navBtnClass}
              onClick={() => swiperRef.current?.slideNext()}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white/70 p-4 shadow-lg shadow-slate-200/60 sm:p-6 md:p-8">
          <Swiper
            spaceBetween={12}
            slidesPerView={3}
            breakpoints={{
              480: { slidesPerView: 3, spaceBetween: 12 },
              640: { slidesPerView: 4, spaceBetween: 14 },
              768: { slidesPerView: 5, spaceBetween: 16 },
              1024: { slidesPerView: 6, spaceBetween: 18 },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            className="module-icon-showcase-swiper !overflow-hidden"
          >
            {modules.map((mod, index) => {
              const Icon = mod.icon;
              const isActive = index === activeIndex;

              return (
                <SwiperSlide key={mod.title} className="!h-auto">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(index);
                      swiperRef.current?.slideTo(Math.max(0, index - 1));
                    }}
                    className={`${moduleCardBtnClass} ${
                      isActive
                        ? '!bg-orange-50 ring-1 ring-orange-200'
                        : '!bg-transparent hover:!bg-slate-50'
                    }`}
                  >
                    <div className="relative">
                      <div
                        className={`absolute inset-0 rounded-full blur-xl transition-opacity duration-500 ${
                          isActive ? 'opacity-40' : 'opacity-0 group-hover:opacity-25'
                        }`}
                        style={{ background: mod.color }}
                      />

                      <div
                        className={`relative flex h-[4.25rem] w-[4.25rem] items-center justify-center rounded-full border transition-all duration-500 sm:h-[4.75rem] sm:w-[4.75rem] ${
                          isActive ? 'scale-110' : 'scale-100'
                        }`}
                        style={{
                          borderColor: isActive ? `${mod.color}66` : '#e2e8f0',
                          background: isActive
                            ? `radial-gradient(circle at 30% 25%, ${mod.color}, ${mod.color}cc 60%, ${mod.color}99)`
                            : `radial-gradient(circle at 30% 25%, ${mod.color}28, ${mod.color}12 65%, #ffffff)`,
                          boxShadow: isActive
                            ? `0 10px 24px ${mod.color}40, inset 0 1px 0 rgba(255,255,255,0.45)`
                            : '0 4px 14px rgba(15,23,42,0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
                        }}
                      >
                        <div className="absolute inset-[7px] rounded-full bg-gradient-to-b from-white/50 to-transparent" />
                        <Icon
                          className={`relative z-10 !h-7 !w-7 drop-shadow-sm sm:!h-8 sm:!w-8 ${
                            isActive ? '!text-white' : ''
                          }`}
                          style={{ color: isActive ? '#fff' : mod.color }}
                          strokeWidth={isActive ? 2.2 : 1.9}
                        />
                      </div>
                    </div>

                    <span
                      className={`px-1 text-center !text-[11px] font-semibold leading-snug transition-colors duration-300 sm:!text-xs md:!text-[13px] ${
                        isActive ? '!text-slate-900' : '!text-slate-500 group-hover:!text-slate-800'
                      }`}
                    >
                      {mod.title}
                    </span>

                    <span
                      className={`h-1 w-6 rounded-full transition-all duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ background: mod.color }}
                    />
                  </button>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        <style jsx global>{`
          .module-showcase-nav {
            padding: 0 !important;
            min-width: 2.5rem !important;
            width: 2.5rem !important;
            height: 2.5rem !important;
            color: #334155 !important;
            background: #fff !important;
          }
          .module-showcase-nav svg {
            color: currentColor !important;
            width: 1.25rem !important;
            height: 1.25rem !important;
          }
          .module-icon-showcase-swiper,
          .module-icon-showcase-swiper .swiper-wrapper {
            overflow: hidden !important;
          }
        `}</style>

        <p className="mt-5 text-center text-xs !text-slate-500">
          <span className="font-medium !text-slate-800">{modules[activeIndex]?.title}</span>
          <span className="mx-2 !text-slate-300">·</span>
          {activeIndex + 1} of {modules.length}
        </p>
      </div>
    </section>
  );
}
