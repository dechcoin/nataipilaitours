import { Clock, Compass, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Language } from '../types';
import { SITE_CONFIG } from '../data/siteConfig';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="bg-gradient-to-br from-[#083B6B] via-[#0B4F8C] to-[#0B6A7A] text-white/90 pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            {/* Company Identity */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-white">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">
                    {SITE_CONFIG.companyName[lang]}
                  </div>
                  <div className="text-xs text-[#99F6E4]">
                    {SITE_CONFIG.companyName[lang === 'th' ? 'en' : 'th']}
                  </div>
                </div>
              </div>
              <p className="text-sm text-white/80 leading-relaxed max-w-md">
                {SITE_CONFIG.tagline[lang]} — {SITE_CONFIG.tatLicensePlaceholder[lang]}
              </p>
              <div className="flex items-start gap-2.5 text-sm text-white/85">
                <MapPin className="w-4 h-4 text-[#FDE68A] shrink-0 mt-1" />
                <span>{SITE_CONFIG.address[lang]}</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-bold text-white text-sm uppercase tracking-wider">
                {lang === 'th' ? 'เมนูลัด' : 'Quick Links'}
              </h4>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#packages" className="hover:text-[#FDE68A] transition-colors">
                    {lang === 'th' ? 'แพ็กเกจทัวร์เขาสก–เชี่ยวหลาน' : 'Khao Sok & Cheow Lan Packages'}
                  </a>
                </li>
                <li>
                  <a href="#pickup" className="hover:text-[#FDE68A] transition-colors">
                    {lang === 'th' ? 'โซนรถรับส่งพังงา–ภูเก็ต' : 'Phang Nga & Phuket Pickup'}
                  </a>
                </li>
                <li>
                  <a href="#booking" className="hover:text-[#FDE68A] transition-colors">
                    {lang === 'th' ? 'คำนวณราคา & จองทัวร์' : 'Price Estimator & Booking'}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#FDE68A] transition-colors">
                    {lang === 'th' ? 'คำถามที่พบบ่อย' : 'FAQ'}
                  </a>
                </li>
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="font-bold text-white text-sm uppercase tracking-wider">
                {lang === 'th' ? 'ติดต่อสอบถาม / จองทัวร์' : 'Contact & Reservations'}
              </h4>
              <ul className="space-y-3 text-sm text-white/85">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#FDE68A]" />
                  <a
                    href={`tel:${SITE_CONFIG.contact.phoneHref}`}
                    className="hover:text-[#FDE68A] transition-colors"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#86EFAC]" />
                  <span>
                    WhatsApp / LINE: <strong className="text-white">{SITE_CONFIG.contact.lineId}</strong>
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#FDE68A]" />
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="hover:text-[#FDE68A] transition-colors"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-white/75">
                  <Clock className="w-4 h-4 text-[#FDE68A]" />
                  <span>{SITE_CONFIG.contact.operatingHours[lang]}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
            <div>
              © {year} {SITE_CONFIG.companyName.en.replace(/\.$/, '')}. All rights reserved.
            </div>
            <div>
              {lang === 'th'
                ? 'เขาสก • เขื่อนเชี่ยวหลาน • พังงา • ภูเก็ต'
                : 'Khao Sok • Cheow Lan Lake • Phang Nga • Phuket'}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Quick WhatsApp Chat Button */}
      <a
        href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-xl transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">
          {lang === 'th' ? 'แชทสอบถามด่วน' : 'Chat on WhatsApp'}
        </span>
      </a>
    </>
  );
}
