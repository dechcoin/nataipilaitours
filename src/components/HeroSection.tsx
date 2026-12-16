import { useState } from 'react';
import { ArrowRight, Calendar, MapPin, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { Language, PickupZoneId, TourId } from '../types';
import { PICKUP_ZONES, TOUR_PACKAGES } from '../data/toursData';

interface HeroSectionProps {
  lang: Language;
  onQuickPlan: (tourId: TourId, pickupZoneId: PickupZoneId, adults: number) => void;
}

export function HeroSection({ lang, onQuickPlan }: HeroSectionProps) {
  const [selectedTour, setSelectedTour] = useState<TourId>('2d1n');
  const [selectedZone, setSelectedZone] = useState<PickupZoneId>('natai');
  const [adults, setAdults] = useState<number>(2);

  const handlePlanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickPlan(selectedTour, selectedZone, adults);
    const el = document.getElementById('booking');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative bg-[#F6FAFD] pt-[65px] pb-10 lg:bg-transparent lg:min-h-[92vh] lg:flex lg:flex-col lg:justify-start lg:pt-32 lg:pb-48 overflow-hidden"
    >
      {/* Desktop Full-Bleed Background Image */}
      <div className="hidden lg:block absolute inset-0">
        <img
          src="/images/hero-cheow-lan.jpg"
          alt="Cheow Lan Lake Khao Sok National Park"
          className="w-full h-full object-cover object-center scale-[1.01] brightness-[1.04] saturate-[1.2]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#062E22]/55 via-[#0B4A36]/20 to-[#062E22]/75" />
      </div>

      {/* Mobile Clean Top Photo Banner (Unobstructed Lake & Longtail Boat) */}
      <div className="lg:hidden w-full aspect-[16/10] overflow-hidden bg-[#062E22]">
        <img
          src="/images/hero-cheow-lan.jpg"
          alt="Cheow Lan Lake Khao Sok National Park"
          className="w-full h-full object-cover object-center brightness-[1.04] saturate-[1.2]"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6 sm:pt-8 lg:pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Left Column: Hero Messaging */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF4FC] border border-[#D5E8FA] text-[#0B4F8C] lg:bg-white/15 lg:backdrop-blur-md lg:border-[#99F6E4]/45 lg:text-[#CCFBF1] text-xs sm:text-sm font-medium mb-4 lg:mb-6">
              <Sparkles className="w-4 h-4 text-[#0D9488] lg:text-[#FDE68A] shrink-0" />
              <span>
                {lang === 'th'
                  ? 'ผู้เชี่ยวชาญเส้นทาง พังงา • ภูเก็ต → เขาสก & เขื่อนเชี่ยวหลาน'
                  : 'Direct Local Specialist: Phang Nga & Phuket → Khao Sok & Cheow Lan Lake'}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#0F172A] lg:text-white leading-[1.14] lg:leading-[1.12] tracking-tight mb-4 lg:mb-5">
              {lang === 'th' ? (
                <>
                  สัมผัสความมหัศจรรย์
                  <span className="block text-[#0D9488] lg:text-[#99F6E4] mt-1">
                    เขาสก &amp; เขื่อนเชี่ยวหลาน
                  </span>
                </>
              ) : (
                <>
                  Discover the Emerald Soul of{' '}
                  <span className="text-[#0D9488] lg:text-[#99F6E4] italic">
                    Khao Sok &amp; Cheow Lan Lake
                  </span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-lg text-[#475569] lg:text-white/90 leading-relaxed max-w-2xl mb-6 lg:mb-7">
              {lang === 'th'
                ? 'เลือกเที่ยวได้ทั้งแบบ เดย์ทริป, 2 วัน 1 คืน นอนแพกลางน้ำ หรือ 3 วัน 2 คืน ครบจบทั้งป่าและเขื่อน พร้อมรถตู้ VIP รับส่งตรงถึงหน้าโรงแรมในหาดนาใต้ โคกกลอย เขาหลัก และภูเก็ต'
                : 'Curated Day Trips, 2-Day 1-Night Floating Raft House escapes, and 3-Day 2-Night Rainforest & Lake expeditions—complete with door-to-door VIP minivan pickup from Natai Beach, Khao Lak, and Phuket.'}
            </p>

            {/* Trust Pills */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#334155] lg:text-white/95">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#0B4F8C] lg:text-[#FDE68A]" />
                <span>
                  {lang === 'th'
                    ? 'บริษัทจดทะเบียนถูกต้องใน จ.พังงา'
                    : 'Licensed Local Operator in Phang Nga'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0D9488] lg:text-[#99F6E4]" />
                <span>
                  {lang === 'th'
                    ? 'รับส่งฟรี โซนนาใต้–โคกกลอย–เขาหลัก'
                    : 'FREE Pickup from Natai & Khao Lak'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#0B4F8C] lg:text-[#FDE68A]" />
                <span>
                  {lang === 'th'
                    ? 'มีทั้ง Private VIP และ Join Tour'
                    : 'Private VIP & Small-Group Join Tours'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Vertical Quick Trip Planner Card */}
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <form
              onSubmit={handlePlanSubmit}
              className="w-full lg:max-w-[420px] bg-white/95 backdrop-blur-md rounded-2xl p-5 lg:p-6 shadow-lg lg:shadow-2xl border border-[#DCE7F2] space-y-3.5 lg:space-y-4"
            >
              <div className="flex items-center justify-between gap-2 pb-2.5 lg:pb-3 border-b border-[#EBF2F8]">
                <h2 className="text-base lg:text-[20px] font-bold text-[#0F172A]">
                  {lang === 'th' ? 'เช็กราคาทัวร์ด่วน' : 'Quick Price Check'}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E8FAF7] text-[#0D9488] text-[11px] lg:text-xs font-semibold">
                  {lang === 'th' ? 'คำนวณราคาทันที' : 'Instant estimate'}
                </span>
              </div>

              <div>
                <label
                  htmlFor="hero-tour"
                  className="flex items-center gap-1.5 text-[11px] lg:text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#0D9488]" />
                  {lang === 'th' ? 'เลือกแพ็กเกจทัวร์' : 'Select Tour Package'}
                </label>
                <select
                  id="hero-tour"
                  value={selectedTour}
                  onChange={(e) => setSelectedTour(e.target.value as TourId)}
                  className="w-full rounded-xl border border-[#DCE7F2] bg-[#F8FBFE] px-3.5 py-2.5 lg:py-3 text-sm lg:text-[15px] font-medium text-[#0F172A] focus:border-[#0B4F8C] focus:bg-white focus:outline-none"
                >
                  {TOUR_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.duration[lang]} — {pkg.title[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-pickup-zone"
                  className="flex items-center gap-1.5 text-[11px] lg:text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-1.5"
                >
                  <MapPin className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#0D9488]" />
                  {lang === 'th'
                    ? 'จุดรับส่ง (โรงแรม / สนามบิน)'
                    : 'Pickup Area (Phang Nga / Phuket)'}
                </label>
                <select
                  id="hero-pickup-zone"
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value as PickupZoneId)}
                  className="w-full rounded-xl border border-[#DCE7F2] bg-[#F8FBFE] px-3.5 py-2.5 lg:py-3 text-sm lg:text-[15px] font-medium text-[#0F172A] focus:border-[#0B4F8C] focus:bg-white focus:outline-none"
                >
                  {PICKUP_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.name[lang]} {z.isFree ? (lang === 'th' ? '(รับส่งฟรี)' : '(FREE)') : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-12 gap-2.5 lg:gap-3 items-end">
                <div className="col-span-5">
                  <label
                    htmlFor="hero-guests"
                    className="flex items-center gap-1.5 text-[11px] lg:text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-1.5"
                  >
                    <Users className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#0D9488]" />
                    {lang === 'th' ? 'ผู้เดินทาง' : 'Guests'}
                  </label>
                  <select
                    id="hero-guests"
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#DCE7F2] bg-[#F8FBFE] px-3 py-2.5 lg:py-3 text-sm lg:text-[15px] font-medium text-[#0F172A] focus:border-[#0B4F8C] focus:bg-white focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} {lang === 'th' ? 'ท่าน' : num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-span-7">
                  <button
                    type="submit"
                    className="w-full py-2.5 lg:py-3 px-4 rounded-xl bg-gradient-to-r from-[#0B4F8C] to-[#0D9488] hover:from-[#093F70] hover:to-[#0B7D73] text-white font-semibold text-sm lg:text-[15px] flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                  >
                    <span>{lang === 'th' ? 'คำนวณราคา' : 'Get Price'}</span>
                    <ArrowRight className="w-4 h-4 lg:w-[18px] lg:h-[18px]" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
