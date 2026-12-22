'use client';

import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { Lang, translations } from '@/data/translations';
import { siteConfig } from '@/config/siteConfig';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
}

export function Header({ lang, onToggleLang }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-50 bg-navy/90 backdrop-blur-md border-b border-white/10 text-white">
      {siteConfig.showLimitedSlotsBanner && (
        <div className="bg-gold text-navy text-xs sm:text-sm font-bold text-center py-1.5 px-4">
          {t.limitedBanner}
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3">
          <a href="#top" className="flex items-center gap-3 shrink-0">
            <img
              src="/logo.png"
              alt="Alvi Construction Company"
              className="h-11 w-11 object-contain rounded-lg bg-white p-1"
            />
            <div className="leading-tight">
              <span className="font-heading font-extrabold text-sm sm:text-base tracking-wide block text-warmWhite">
                {t.brandName}
              </span>
              <span className="text-[11px] text-slate-300 tracking-wider uppercase block">
                {t.brandSub}
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-200" aria-label="Primary Navigation">
            <a href="#about" className="hover:text-gold transition-colors">{t.nav.about}</a>
            <a href="#services" className="hover:text-gold transition-colors">{t.nav.services}</a>
            <a href="#projects" className="hover:text-gold transition-colors">{t.nav.projects}</a>
            <a href="#faq" className="hover:text-gold transition-colors">{t.nav.faq}</a>
            <a href="#finder" className="hover:text-gold transition-colors">{t.nav.contact}</a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/20 text-xs sm:text-sm font-semibold text-warmWhite hover:border-gold hover:text-gold transition-colors"
              aria-label="Toggle Language"
            >
              <Globe className="w-4 h-4" />
              <span>{lang === 'en' ? 'اردو' : 'English'}</span>
            </button>

            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center bg-gold hover:bg-goldHover text-navy font-bold text-xs sm:text-sm px-4 py-2.5 rounded-lg transition-colors"
            >
              {t.nav.cta}
            </a>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-lg border border-white/20 text-white hover:bg-white/10"
              aria-label="Toggle Menu"
              aria-expanded={open}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-navy border-t border-white/10 px-4 py-4 space-y-3 text-sm font-semibold">
          <a href="#about" onClick={() => setOpen(false)} className="block py-1.5 text-slate-200 hover:text-gold">{t.nav.about}</a>
          <a href="#services" onClick={() => setOpen(false)} className="block py-1.5 text-slate-200 hover:text-gold">{t.nav.services}</a>
          <a href="#projects" onClick={() => setOpen(false)} className="block py-1.5 text-slate-200 hover:text-gold">{t.nav.projects}</a>
          <a href="#faq" onClick={() => setOpen(false)} className="block py-1.5 text-slate-200 hover:text-gold">{t.nav.faq}</a>
          <a href="#finder" onClick={() => setOpen(false)} className="block py-1.5 text-slate-200 hover:text-gold">{t.nav.contact}</a>
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-gold text-navy font-bold py-2.5 rounded-lg"
          >
            {t.nav.cta}
          </a>
        </div>
      )}
    </header>
  );
}
