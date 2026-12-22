'use client';

import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, useInView, useScroll, useReducedMotion } from 'framer-motion';
import {
  Building2,
  Hammer,
  Compass,
  PaintBucket,
  Sun,
  HardHat,
  Truck,
  CheckCircle2,
  ChevronDown,
  X,
  MessageCircle,
  Target,
  Eye,
  FileX2,
  Users,
  TrendingUp,
  UserX,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { Lang, translations } from '@/data/translations';
import { siteConfig } from '@/config/siteConfig';
import projectsData from '@/data/projects.json';

interface ProjectItem {
  id: string;
  image: string;
  title: string;
  titleUr: string;
  area: string;
  areaUr: string;
  type: string;
}

function HugeStat({
  value,
  suffix,
  displayText,
  label,
}: {
  value: number;
  suffix: string;
  displayText?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || displayText || value === 0) return;
    if (shouldReduceMotion) {
      setCount(value);
      return;
    }
    const duration = 1000;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };
    requestAnimationFrame(step);
  }, [isInView, value, shouldReduceMotion, displayText]);

  return (
    <div ref={ref} className="py-4 text-center">
      {displayText ? (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gold"
        >
          {displayText}
        </motion.div>
      ) : (
        <div className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-warmWhite">
          {count}
          <span className="text-gold">{suffix}</span>
        </div>
      )}
      <div className="text-base font-semibold text-slate-300 mt-2">{label}</div>
    </div>
  );
}

export default function HomePage() {
  const [lang, setLang] = useState<Lang>('en');
  const [filter, setFilter] = useState<'all' | 'Homes' | 'Commercial'>('all');
  const [lightboxItem, setLightboxItem] = useState<ProjectItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState('');

  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  useEffect(() => {
    const saved = localStorage.getItem('alvi_lang') as Lang | null;
    if (saved === 'en' || saved === 'ur') setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    localStorage.setItem('alvi_lang', lang);
  }, [lang]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [shouldReduceMotion]);

  const t = translations[lang];
  const projects = projectsData as ProjectItem[];
  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.type === filter);

  const serviceIcons = [Building2, Hammer, Compass, PaintBucket, Sun, HardHat];
  const problemIcons = [FileX2, Users, TrendingUp, UserX];
  const stepImages = [
    '/projects/previous-projects.webp',
    '/projects/previous-2.webp',
    '/projects/previous-projects.webp',
    '/projects/previous-2.webp',
  ];

  const handleFinderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const plot = q1 || t.finder.q1Options[1];
    const svc = q2 || t.finder.q2Options[0];
    const start = q3 || t.finder.q3Options[0];
    const msg =
      `Assalam-o-Alaikum Engr. Rizwan, I completed the 3-question project finder:%0A` +
      `- Plot Size: ${encodeURIComponent(plot)}%0A` +
      `- Service: ${encodeURIComponent(svc)}%0A` +
      `- Start Timeline: ${encodeURIComponent(start)}%0A%0A` +
      `Please book my free site visit.`;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen flex flex-col text-base">
      <Header lang={lang} onToggleLang={() => setLang(lang === 'en' ? 'ur' : 'en')} />

      <main className="flex-1">
        {/* 1. HERO (Full Screen) */}
        <section id="top" className="bg-navy text-warmWhite min-h-[calc(100vh-80px)] flex items-center py-14 sm:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <span className="inline-block text-gold font-bold text-xs sm:text-sm uppercase tracking-widest mb-4">
                  {t.hero.eyebrow}
                </span>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                  {t.hero.h1}
                </h1>
                <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-8 max-w-xl">
                  {t.hero.h2}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sweep inline-flex items-center justify-center bg-gold hover:bg-goldHover text-navy font-bold px-7 py-4 rounded-xl transition-colors"
                  >
                    {t.hero.primaryBtn}
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center border border-white/30 hover:border-gold hover:text-gold text-warmWhite font-semibold px-7 py-4 rounded-xl transition-colors"
                  >
                    {t.hero.secondaryBtn}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <BeforeAfterSlider />
              </div>
            </div>
          </div>
        </section>

        {/* 2. STATS (One Navy Band, Huge Numbers, No Small Cards) */}
        <section className="bg-navy text-warmWhite py-14 sm:py-16 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              {t.stats.map((stat, idx) => (
                <HugeStat
                  key={idx}
                  value={stat.value}
                  suffix={stat.suffix}
                  displayText={'displayText' in stat ? stat.displayText : undefined}
                  label={stat.label}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 3. ABOUT (One Combined Section: Founder Photo + Story + Mission & Vision Panels) */}
        <section id="about" className="py-20 sm:py-28 bg-warmWhite text-navy">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest">
              {t.about.eyebrow}
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy mt-2 mb-12">
              {t.about.title}
            </h2>

            <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden bg-navy aspect-[4/5] shadow-xl">
                  <img
                    src="/projects/previous-projects.webp"
                    alt={t.about.founderName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                  {t.about.founderName}
                </h3>
                <p className="text-gold font-bold text-base">{t.about.founderRole}</p>
                <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                  {t.about.story}
                </p>
                <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                  {t.about.founderBio}
                </p>
              </div>
            </div>

            {/* Mission & Vision as Two Equal Large Panels */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-navy text-warmWhite p-8 sm:p-10 rounded-2xl">
                <Target className="w-9 h-9 text-gold mb-4" />
                <span className="text-gold font-bold text-xs uppercase tracking-widest">
                  {t.about.missionLabel}
                </span>
                <p className="font-heading text-xl sm:text-2xl font-bold mt-3 leading-snug">
                  {t.about.mission}
                </p>
              </div>
              <div className="bg-navy text-warmWhite p-8 sm:p-10 rounded-2xl">
                <Eye className="w-9 h-9 text-gold mb-4" />
                <span className="text-gold font-bold text-xs uppercase tracking-widest">
                  {t.about.visionLabel}
                </span>
                <p className="font-heading text-xl sm:text-2xl font-bold mt-3 leading-snug">
                  {t.about.vision}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PROBLEM (Compact Row of 4 Icons Crossed Out on Scroll) */}
        <section className="py-16 sm:py-24 bg-navy text-warmWhite border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-gold font-bold text-xs uppercase tracking-widest">
                {t.problemSolution.eyebrow}
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-extrabold mt-2">
                {t.problemSolution.title}
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {t.problemSolution.problems.map((prob, idx) => {
                const Icon = problemIcons[idx] || FileX2;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0.4 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    className="relative bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
                  >
                    <Icon className="w-8 h-8 text-gold mx-auto mb-3" />
                    <span className="relative inline-block font-heading font-bold text-base sm:text-lg text-warmWhite">
                      {prob}
                      <motion.span
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ delay: 0.2 + idx * 0.15, duration: 0.45 }}
                        className="absolute left-0 right-0 top-1/2 h-0.5 bg-red-500 origin-left"
                      />
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. ONE-TEAM SYSTEM (Vertical Timeline with Gold Scroll-Fill Line) */}
        <section className="py-20 sm:py-28 bg-slate-100 text-navy">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-14">
              <span className="text-gold font-bold text-xs uppercase tracking-widest">
                {t.problemSolution.solutionEyebrow}
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy mt-2">
                {t.problemSolution.solutionTitle}
              </h2>
            </div>

            <div ref={timelineRef} className="relative ps-8 sm:ps-12">
              {/* Vertical track & filling gold line */}
              <div className="absolute top-0 bottom-0 start-3 sm:start-4 w-1 bg-slate-300 rounded-full overflow-hidden">
                <motion.div
                  className="w-full h-full bg-gold origin-top"
                  style={{ scaleY: shouldReduceMotion ? 1 : timelineProgress }}
                />
              </div>

              <div className="space-y-12">
                {t.problemSolution.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="relative grid md:grid-cols-12 gap-6 items-center bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm"
                  >
                    <div className="md:col-span-7">
                      <span className="font-heading text-4xl sm:text-5xl font-extrabold text-gold/80 block mb-2">
                        {step.num}
                      </span>
                      <h3 className="font-heading text-2xl font-bold text-navy mb-2">
                        {step.title}
                      </h3>
                      <p className="text-slate-700 text-base leading-relaxed mb-4">
                        {step.desc}
                      </p>
                      <div className="inline-flex items-center gap-2 bg-slate-100 px-3.5 py-2 rounded-lg text-sm font-semibold text-navy">
                        <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                        <span>
                          {t.problemSolution.receiveLabel}: {step.receive}
                        </span>
                      </div>
                    </div>
                    <div className="md:col-span-5">
                      <img
                        src={stepImages[idx]}
                        alt={step.title}
                        className="w-full h-44 object-cover rounded-xl"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. SERVICES BENTO GRID (2 Large Image Tiles + 4 Smaller Tiles) */}
        <section id="services" className="py-20 sm:py-28 bg-navy text-warmWhite">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="text-gold font-bold text-xs uppercase tracking-widest">
                {t.services.eyebrow}
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-extrabold mt-2">
                {t.services.title}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.services.items.map((item, idx) => {
                const Icon = serviceIcons[idx] || Building2;
                const isLarge = idx < 2;
                return (
                  <article
                    key={idx}
                    className={`group relative rounded-2xl overflow-hidden border border-white/15 bg-navyLight flex flex-col justify-between ${
                      isLarge ? 'lg:col-span-2 min-h-[320px]' : 'min-h-[250px]'
                    }`}
                  >
                    {isLarge && (
                      <div className="absolute inset-0 overflow-hidden">
                        <img
                          src={idx === 0 ? '/projects/previous-projects.webp' : '/projects/previous-2.webp'}
                          alt={item.title}
                          className="w-full h-full object-cover opacity-30 transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-transparent" />
                      </div>
                    )}

                    <div className="relative z-10 p-7 flex flex-col justify-between h-full">
                      <div>
                        <div className="w-11 h-11 rounded-xl bg-gold/15 text-gold flex items-center justify-center mb-4">
                          <Icon className="w-6 h-6" />
                        </div>
                        <h3 className="font-heading text-xl sm:text-2xl font-bold mb-2">
                          {item.title}
                        </h3>
                        <p className="text-slate-300 text-base leading-relaxed mb-5">
                          {item.desc}
                        </p>
                      </div>
                      <a
                        href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                          `Assalam-o-Alaikum, I would like to enquire about ${item.title}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-gold hover:underline"
                      >
                        {t.services.enquire} &rarr;
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. PROJECTS (Large Masonry Gallery with Compressed WebP) */}
        <section id="projects" className="py-20 sm:py-28 bg-warmWhite text-navy">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-gold font-bold text-xs uppercase tracking-widest">
                  {t.projects.eyebrow}
                </span>
                <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-navy mt-2">
                  {t.projects.title}
                </h2>
                <p className="text-slate-600 text-base mt-2">{t.projects.subtitle}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['all', t.projects.filters.all],
                    ['Homes', t.projects.filters.homes],
                    ['Commercial', t.projects.filters.commercial],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      filter === key
                        ? 'bg-navy text-warmWhite'
                        : 'bg-white text-navy border border-slate-300 hover:border-gold'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filteredProjects.map((proj) => (
                <article
                  key={proj.id}
                  onClick={() => setLightboxItem(proj)}
                  className="break-inside-avoid group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm cursor-pointer"
                >
                  <div className="overflow-hidden">
                    <img
                      src={proj.image}
                      alt={lang === 'ur' ? proj.titleUr : proj.title}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-bold text-lg text-navy">
                      {lang === 'ur' ? proj.titleUr : proj.title}
                    </h3>
                    <p className="text-base text-slate-600 mt-1">
                      {lang === 'ur' ? proj.areaUr : proj.area}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        {lightboxItem && (
          <div
            className="fixed inset-0 z-50 bg-navy/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="absolute top-3 right-3 bg-navy text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-gold hover:text-navy"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxItem.image}
                alt={lang === 'ur' ? lightboxItem.titleUr : lightboxItem.title}
                className="w-full max-h-[75vh] object-contain bg-slate-900"
              />
              <div className="p-4">
                <h4 className="font-heading font-bold text-navy text-lg">
                  {lang === 'ur' ? lightboxItem.titleUr : lightboxItem.title}
                </h4>
                <p className="text-base text-slate-600">
                  {lang === 'ur' ? lightboxItem.areaUr : lightboxItem.area}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Own Machinery */}
        <section className="py-14 bg-navy text-warmWhite">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <span className="text-gold font-bold text-xs uppercase tracking-widest">
                  {t.machinery.eyebrow}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold mt-1">
                  {t.machinery.title}
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {t.machinery.items.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-2.5 rounded-xl text-sm font-semibold"
                  >
                    <Truck className="w-4 h-4 text-gold" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3-Question Project Finder */}
        <section id="finder" className="py-20 sm:py-28 bg-slate-100 border-y border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-navy text-warmWhite rounded-3xl p-7 sm:p-12 shadow-2xl border border-white/10">
              <span className="text-gold font-bold text-xs uppercase tracking-widest">
                {t.finder.eyebrow}
              </span>
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold mt-2 mb-3">
                {t.finder.title}
              </h2>
              <p className="text-slate-300 text-base mb-8">{t.finder.subtitle}</p>

              <form onSubmit={handleFinderSubmit} className="space-y-6">
                <div>
                  <label className="block text-base font-bold text-warmWhite mb-2.5">{t.finder.q1}</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {t.finder.q1Options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setQ1(opt)}
                        className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                          q1 === opt
                            ? 'bg-gold text-navy border-gold'
                            : 'bg-white/5 text-slate-200 border-white/15 hover:border-gold'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-base font-bold text-warmWhite mb-2.5">{t.finder.q2}</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {t.finder.q2Options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setQ2(opt)}
                        className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                          q2 === opt
                            ? 'bg-gold text-navy border-gold'
                            : 'bg-white/5 text-slate-200 border-white/15 hover:border-gold'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-base font-bold text-warmWhite mb-2.5">{t.finder.q3}</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {t.finder.q3Options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setQ3(opt)}
                        className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                          q3 === opt
                            ? 'bg-gold text-navy border-gold'
                            : 'bg-white/5 text-slate-200 border-white/15 hover:border-gold'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-sweep w-full bg-gold hover:bg-goldHover text-navy font-bold py-4 rounded-xl text-base transition-colors"
                >
                  {t.finder.cta}
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 sm:py-28 bg-warmWhite">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-gold font-bold text-xs uppercase tracking-widest">
              {t.faq.eyebrow}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-navy mt-2 mb-10">
              {t.faq.title}
            </h2>

            <div className="space-y-3">
              {t.faq.items.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between p-5 text-start font-heading font-bold text-navy hover:bg-slate-50"
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-gold shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-slate-600 text-base leading-relaxed border-t border-slate-100 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* P.S. Section */}
        <section className="py-16 bg-navy text-warmWhite border-t border-white/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block text-gold font-heading font-extrabold text-sm uppercase tracking-widest mb-3">
              {t.ps.label}
            </span>
            <p className="text-lg sm:text-xl text-slate-200 leading-relaxed mb-7">{t.ps.text}</p>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sweep inline-flex items-center justify-center bg-gold hover:bg-goldHover text-navy font-bold px-8 py-4 rounded-xl transition-colors"
            >
              {t.ps.cta}
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#060B14] text-slate-300 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            <div>
              <h3 className="font-heading text-white font-bold text-lg mb-3">{t.brandName}</h3>
              <p className="text-base text-slate-400 leading-relaxed">{t.footer.about}</p>
            </div>
            <div>
              <h4 className="font-heading text-white font-bold text-base mb-3">
                {t.footer.locationsLabel}
              </h4>
              <p className="text-base text-slate-400">{siteConfig.locations}</p>
            </div>
            <div>
              <h4 className="font-heading text-white font-bold text-base mb-3">
                {t.footer.contactLabel}
              </h4>
              <ul className="space-y-1.5 text-base">
                {siteConfig.phones.map((phone) => (
                  <li key={phone}>
                    <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-gold">
                      {phone}
                    </a>
                  </li>
                ))}
                {siteConfig.emails.map((email) => (
                  <li key={email}>
                    <a href={`mailto:${email}`} className="hover:text-gold">
                      {email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-6 text-sm text-slate-500 flex flex-wrap justify-between gap-2">
            <span>{t.footer.copyright}</span>
            <span>Karachi, Pakistan</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 end-5 z-50 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-sm px-4 py-3 rounded-full shadow-lg transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
