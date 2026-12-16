import { useEffect, useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';
import { Language } from '../types';
import { SITE_CONFIG } from '../data/siteConfig';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#packages', label: lang === 'th' ? 'แพ็กเกจทัวร์' : 'Packages' },
    { href: '#pickup', label: lang === 'th' ? 'รถรับส่ง VIP' : 'Pickup & Vans' },
    { href: '#booking', label: lang === 'th' ? 'คำนวณราคา & จอง' : 'Book Now' },
    { href: '#reviews', label: lang === 'th' ? 'รีวิวลูกค้า' : 'Reviews' },
    { href: '#faq', label: lang === 'th' ? 'คำถามที่พบบ่อย' : 'FAQ' },
  ];

  const isSolid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isSolid
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-[#E2ECF5] py-3'
          : 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E2ECF5] py-3 lg:bg-transparent lg:bg-gradient-to-b lg:from-[#062E22]/60 lg:to-transparent lg:backdrop-blur-none lg:shadow-none lg:border-b-0 lg:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 group">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shadow-sm shrink-0 ${
              isSolid
                ? 'bg-[#0B4F8C] text-white group-hover:bg-[#0D9488]'
                : 'bg-[#0B4F8C] text-white group-hover:bg-[#0D9488] lg:bg-white/15 lg:border lg:border-white/30 lg:group-hover:border-[#0D9488]'
            }`}
          >
            <Compass className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <div
              className={`font-serif text-lg sm:text-xl font-semibold tracking-wide transition-colors ${
                isSolid ? 'text-[#0F172A]' : 'text-[#0F172A] lg:text-white'
              }`}
            >
              {SITE_CONFIG.brandShort[lang]}
            </div>
            <div
              className={`whitespace-nowrap text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.18em] font-medium transition-colors ${
                isSolid ? 'text-[#0D9488]' : 'text-[#0D9488] lg:text-[#99F6E4]'
              }`}
            >
              Khao Sok • Cheow Lan
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          className={`hidden lg:flex items-center gap-7 text-sm font-medium transition-colors ${
            isSolid ? 'text-[#334155]' : 'text-white/90'
          }`}
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={
                isSolid
                  ? 'hover:text-[#0B4F8C] transition-colors'
                  : 'hover:text-[#FDE68A] transition-colors'
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Switcher */}
          <div
            className={`flex items-center rounded-full p-0.5 border text-xs font-semibold transition-colors ${
              isSolid
                ? 'bg-[#F1F7FC] border-[#DCE7F2]'
                : 'bg-[#F1F7FC] border-[#DCE7F2] lg:bg-white/15 lg:border-white/25 lg:backdrop-blur-sm'
            }`}
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0B4F8C] text-white'
                  : isSolid
                    ? 'text-[#475569] hover:text-[#0B4F8C]'
                    : 'text-[#475569] hover:text-[#0B4F8C] lg:text-white/85 lg:hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('th')}
              aria-pressed={lang === 'th'}
              className={`px-2.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                lang === 'th'
                  ? 'bg-[#0B4F8C] text-white'
                  : isSolid
                    ? 'text-[#475569] hover:text-[#0B4F8C]'
                    : 'text-[#475569] hover:text-[#0B4F8C] lg:text-white/85 lg:hover:text-white'
              }`}
            >
              TH
            </button>
          </div>

          <a
            href="#booking"
            className={`hidden sm:inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold transition-colors shadow-sm ${
              isSolid
                ? 'bg-[#0B4F8C] hover:bg-[#093F70] text-white'
                : 'bg-[#0B4F8C] hover:bg-[#093F70] lg:bg-[#F59E0B] lg:hover:bg-[#D97706] text-white'
            }`}
          >
            {lang === 'th' ? 'เช็กราคา & จองทัวร์' : 'Check Price & Book'}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-full transition-colors cursor-pointer text-[#0F172A] hover:bg-[#F1F7FC]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E2ECF5] px-6 py-5 space-y-3 shadow-2xl">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-base font-medium text-[#1E293B] hover:text-[#0B4F8C]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setMobileOpen(false)}
            className="mt-2 block w-full text-center py-3 rounded-xl bg-[#0B4F8C] text-white font-semibold"
          >
            {lang === 'th' ? 'คำนวณราคา & จองเลย' : 'Calculate Price & Book'}
          </a>
        </div>
      )}
    </header>
  );
}
