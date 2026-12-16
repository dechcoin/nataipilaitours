import { ArrowUpRight, Check, Clock, Sparkles } from 'lucide-react';
import { Language, TourId, TourPackage } from '../types';
import { TOUR_PACKAGES } from '../data/toursData';
import { formatTHB } from '../utils/pricing';

interface PackagesSectionProps {
  lang: Language;
  onSelectDetail: (tour: TourPackage) => void;
  onBookTour: (tourId: TourId) => void;
}

export function PackagesSection({ lang, onSelectDetail, onBookTour }: PackagesSectionProps) {
  return (
    <section id="packages" className="scroll-mt-16 sm:scroll-mt-20 pt-8 pb-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B4F8C] bg-[#EBF4FC] border border-[#D5E8FA] px-3.5 py-1.5 rounded-full mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
          <span>{lang === 'th' ? 'โปรแกรมทัวร์ยอดนิยม' : 'Signature Tour Packages'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] leading-tight">
          {lang === 'th'
            ? 'เลือกเส้นทางเขาสก & เขื่อนเชี่ยวหลาน ที่ใช่สำหรับคุณ'
            : 'Choose Your Khao Sok & Cheow Lan Journey'}
        </h2>
        <p className="mt-3 text-[#475569] text-sm sm:text-base leading-relaxed">
          {lang === 'th'
            ? 'ครบทั้งแบบไป-กลับ 1 วัน, 2 วัน 1 คืน นอนแพกลางน้ำ และ 3 วัน 2 คืน ครบทั้งป่าเขาสกและเขื่อนเชี่ยวหลาน เลือกได้ทั้งแบบ Join Tour และ Private VIP'
            : 'Thoughtfully crafted 1-Day, 2-Day 1-Night Floating Raft House, and 3-Day 2-Night Rainforest & Lake packages—available as Join-in or exclusive Private VIP tours.'}
        </p>
      </div>

      {/* 3 Package Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        {TOUR_PACKAGES.map((pkg) => (
          <article
            key={pkg.id}
            className={`group relative flex flex-col rounded-3xl overflow-hidden bg-white border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
              pkg.popular
                ? 'border-[#0B4F8C] shadow-lg ring-2 ring-[#0B4F8C]/15'
                : 'border-[#DCE7F2] shadow-sm'
            }`}
          >
            {/* Image */}
            <div className="relative h-60 overflow-hidden">
              <img
                src={pkg.image}
                alt={pkg.title[lang]}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-black/15" />

              <div className="absolute top-3.5 left-3.5">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${
                    pkg.popular
                      ? 'bg-[#F59E0B] text-white'
                      : 'bg-[#0B4F8C]/90 text-white backdrop-blur-sm'
                  }`}
                >
                  {pkg.badge[lang]}
                </span>
              </div>

              <div className="absolute bottom-3.5 left-3.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/95 text-[#0B4F8C] px-3 py-1 rounded-full shadow-sm">
                  <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
                  {pkg.duration[lang]}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-6 flex flex-col">
              <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
                {pkg.title[lang]}
              </h3>
              <p className="text-xs font-semibold text-[#0D9488] mt-1.5">{pkg.subtitle[lang]}</p>
              <p className="text-sm text-[#475569] mt-3 leading-relaxed">
                {pkg.description[lang]}
              </p>

              {/* Highlights */}
              <ul className="mt-5 space-y-2.5 flex-1">
                {pkg.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-[#E8FAF7] text-[#0D9488] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span>{h[lang]}</span>
                  </li>
                ))}
              </ul>

              {/* Pricing Footer */}
              <div className="mt-6 pt-5 border-t border-[#EBF2F8]">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#64748B] font-semibold">
                      {lang === 'th' ? 'เริ่มต้น (Join Tour)' : 'Starting from (Join)'}
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-[#0B4F8C]">
                        {formatTHB(pkg.pricing.joinAdult)}
                      </span>
                      <span className="text-xs text-[#64748B]">
                        / {lang === 'th' ? 'ท่าน' : 'person'}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] uppercase tracking-wider text-[#0D9488] font-semibold">
                      {lang === 'th' ? 'Private VIP เริ่มต้น' : 'Private VIP from'}
                    </div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      {formatTHB(pkg.pricing.privateBaseTwo)}{' '}
                      <span className="font-normal text-xs text-[#64748B]">
                        ({lang === 'th' ? '2 ท่าน' : '2 pax'})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectDetail(pkg)}
                    className="py-2.5 px-3 rounded-xl border border-[#CBDCEB] bg-[#F8FBFE] hover:border-[#0B4F8C] hover:bg-[#EBF4FC] text-[#0B4F8C] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {lang === 'th' ? 'ดูตารางทัวร์' : 'Full Itinerary'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookTour(pkg.id)}
                    className="py-2.5 px-3 rounded-xl bg-[#0B4F8C] hover:bg-[#093F70] text-white text-sm font-semibold flex items-center justify-center gap-1 transition-colors shadow-sm cursor-pointer"
                  >
                    <span>{lang === 'th' ? 'จองทัวร์นี้' : 'Book Now'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
