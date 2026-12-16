import { Car, Clock, MapPin, Shield } from 'lucide-react';
import { Language } from '../types';
import { PICKUP_ZONES } from '../data/toursData';
import { formatTHB } from '../utils/pricing';

interface PickupSectionProps {
  lang: Language;
}

export function PickupSection({ lang }: PickupSectionProps) {
  return (
    <section id="pickup" className="scroll-mt-16 sm:scroll-mt-20 pt-8 pb-12 sm:py-20 bg-white border-y border-[#E2ECF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Fleet Photo & Local Advantage */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B4F8C] bg-[#EBF4FC] border border-[#D5E8FA] px-3.5 py-1.5 rounded-full mb-3">
                <Car className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>
                  {lang === 'th'
                    ? 'บริการรถรับส่ง VIP โดยตรง'
                    : 'Door-to-Door VIP Transport'}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] leading-tight">
                {lang === 'th'
                  ? 'รับส่งตรงจากพังงา & ภูเก็ต ด้วยรถตู้ VIP ของบริษัทเอง'
                  : 'Seamless Pickup from Phang Nga, Natai & Phuket'}
              </h2>
              <p className="mt-3 text-[#475569] leading-relaxed text-sm sm:text-base">
                {lang === 'th'
                  ? 'สำนักงานของเราตั้งอยู่ที่โคกกลอย–นาใต้ จุดเชื่อมต่อระหว่างสนามบินภูเก็ตและเขาสก ทำให้เราบริหารคิวรถตู้ VIP แอร์เย็นฉ่ำพร้อมคนขับมืออาชีพได้อย่างตรงเวลา ปลอดภัย และราคาเป็นธรรม'
                  : 'Based right in Khok Kloi / Natai Beach—the natural gateway between Phuket Airport and Khao Sok—we operate our own fleet of modern air-conditioned VIP minivans for punctual, safe, and effortless transfers.'}
              </p>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#DCE7F2]">
              <img
                src="/images/vip-van-transfer.jpg"
                alt="VIP Minivan Transfer from Natai Beach and Phuket"
                className="w-full h-64 sm:h-72 object-cover"
              />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-gradient-to-r from-[#0B4F8C]/95 to-[#0D9488]/95 backdrop-blur-md text-white rounded-2xl p-4 flex items-center gap-3 shadow-lg">
                <Shield className="w-7 h-7 text-[#FDE68A] shrink-0" />
                <div className="text-xs sm:text-sm">
                  <div className="font-bold">
                    {lang === 'th'
                      ? 'รถตู้ VIP 9–10 ที่นั่ง + ประกันภัยเต็มรูปแบบ'
                      : 'VIP 9–10 Seater Commuter Vans + Full Insurance'}
                  </div>
                  <div className="text-white/85 text-xs">
                    {lang === 'th'
                      ? 'เบาะกว้างปรับเอนสบาย แอร์เย็นฉ่ำ พร้อมรับส่งสนามบินภูเก็ตได้'
                      : 'Spacious reclining seats, cold A/C & direct Phuket Airport (HKT) pickup/drop-off.'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Pickup Zone Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PICKUP_ZONES.map((zone) => (
              <div
                key={zone.id}
                className={`rounded-2xl p-5 sm:p-6 border shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between ${
                  zone.isFree
                    ? 'bg-[#F0F7FF] border-[#D5E8FA]'
                    : 'bg-[#F8FBFE] border-[#E2ECF5]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-[#0B4F8C] font-bold">
                      <MapPin className="w-4 h-4 text-[#0D9488] shrink-0" />
                      <h3 className="text-base leading-snug">{zone.name[lang]}</h3>
                    </div>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed mb-4">
                    {zone.areas[lang]}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-[#DCE7F2] text-xs">
                  <div className="flex items-center justify-between text-[#334155]">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
                      {lang === 'th' ? 'เวลารับโดยประมาณ' : 'Pickup Window'}
                    </span>
                    <span className="font-bold text-[#0B4F8C]">{zone.pickupWindow}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[#334155]">
                    <span className="shrink-0">{lang === 'th' ? 'ค่ารถรับส่งเพิ่ม' : 'Transfer Surcharge'}</span>
                    {zone.isFree ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0D9488] text-white font-bold">
                        {lang === 'th' ? 'รับส่งฟรี ฿0' : 'FREE ฿0'}
                      </span>
                    ) : (
                      <span className="font-semibold text-[#0F172A] text-right">
                        {lang === 'th'
                          ? `+${formatTHB(zone.joinSurchargePerPerson)}/ท่าน (เหมา +${formatTHB(zone.privateSurchargePerVan)})`
                          : `+${formatTHB(zone.joinSurchargePerPerson)}/pax (Private +${formatTHB(zone.privateSurchargePerVan)})`}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
