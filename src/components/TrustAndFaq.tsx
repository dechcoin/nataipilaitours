import { useState } from 'react';
import { Award, ChevronDown, HeartHandshake, Leaf, ShieldCheck, Star } from 'lucide-react';
import { Language } from '../types';
import { FAQS, TESTIMONIALS } from '../data/toursData';

interface TrustAndFaqProps {
  lang: Language;
}

export function TrustAndFaq({ lang }: TrustAndFaqProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pillars = [
    {
      icon: ShieldCheck,
      iconBg: 'bg-[#0B4F8C]',
      cardBg: 'bg-[#F0F7FF] border-[#D5E8FA]',
      title: {
        th: 'ผู้ประกอบการท้องถิ่นตัวจริง',
        en: 'Registered Local Operator',
      },
      desc: {
        th: 'จดทะเบียนบริษัทถูกต้องใน จ.พังงา มีรถตู้ VIP และเครือข่ายแพพักมาตรฐานดูแลเองทุกขั้นตอน',
        en: 'Fully licensed in Phang Nga with our own VIP vans and handpicked Cheow Lan Lake raft house partners.',
      },
    },
    {
      icon: HeartHandshake,
      iconBg: 'bg-[#0D9488]',
      cardBg: 'bg-[#EEFBF9] border-[#C9EFE9]',
      title: {
        th: 'จองตรงไม่ผ่านเอเจนซี่',
        en: 'Direct Price, Zero Middleman',
      },
      desc: {
        th: 'ได้ราคาโปร่งใสโดยไม่บวกค่าคอมมิชชัน OTA 20–25% พร้อมทีมงานตอบแชทดูแลส่วนตัว',
        en: 'Transparent local pricing with no 20–25% OTA markups and fast personal support via WhatsApp & LINE.',
      },
    },
    {
      icon: Award,
      iconBg: 'bg-[#9A7B4F]',
      cardBg: 'bg-[#FBF7F0] border-[#EFE2CD]',
      title: {
        th: 'ชำนาญเส้นทางพังงา–ภูเก็ต–เขาสก',
        en: 'Phang Nga & Phuket Specialists',
      },
      desc: {
        th: 'คนขับและไกด์ท้องถิ่นรู้จังหวะเวลาดีที่สุด พาเลี่ยงช่วงคนแน่นและเก็บมุมถ่ายรูปสวยทุกจุด',
        en: 'Experienced local drivers and guides who know the best timing, hidden viewpoints, and safest routes.',
      },
    },
    {
      icon: Leaf,
      iconBg: 'bg-[#D99B1E]',
      cardBg: 'bg-[#FFFBEB] border-[#FDE68A]',
      title: {
        th: 'ท่องเที่ยวเชิงอนุรักษ์อย่างยั่งยืน',
        en: 'Responsible Eco-Tourism',
      },
      desc: {
        th: 'เคารพธรรมชาติ สัตว์ป่า และชุมชนท้องถิ่นเขาสก เพื่อให้ป่าดึกดำบรรพ์ยังคงงดงามตลอดไป',
        en: 'We support local communities and practice respectful wildlife & rainforest conservation.',
      },
    },
  ];

  return (
    <>
      {/* Why Travel With Us */}
      <section className="pt-8 pb-12 sm:py-20 bg-white border-y border-[#E2ECF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0B4F8C] bg-[#EBF4FC] px-3.5 py-1.5 rounded-full">
              {lang === 'th' ? 'ทำไมต้องเดินทางกับเรา' : 'Why Natai Pilai Tour'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-3">
              {lang === 'th'
                ? 'มาตรฐานบริการอบอุ่น ปลอดภัย และตรงเวลา'
                : 'Warm Southern Hospitality, Built on Trust'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border p-6 transition-shadow hover:shadow-md ${p.cardBg}`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl ${p.iconBg} text-white flex items-center justify-center mb-4 shadow-sm`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-[#0F172A] mb-2">{p.title[lang]}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{p.desc[lang]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="scroll-mt-16 sm:scroll-mt-20 pt-8 pb-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0D9488] bg-[#E8FAF7] px-3.5 py-1.5 rounded-full">
            {lang === 'th' ? 'เสียงจากนักท่องเที่ยว' : 'Guest Stories'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-3">
            {lang === 'th'
              ? 'ความประทับใจจากผู้เดินทางจริง'
              : 'Loved by Travelers from Around the World'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white p-6 border border-[#DCE7F2] shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#F59E0B] mb-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#334155] leading-relaxed">
                  “{item.quote[lang]}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EBF2F8]">
                <div className="font-bold text-sm text-[#0F172A]">{item.name}</div>
                <div className="text-xs text-[#64748B] mt-0.5">{item.origin[lang]}</div>
                <div className="inline-block mt-2 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EBF4FC] text-[#0B4F8C]">
                  {item.tour[lang]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-16 sm:scroll-mt-20 pt-8 pb-12 sm:py-20 bg-white border-t border-[#E2ECF5]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0B4F8C] bg-[#EBF4FC] px-3.5 py-1.5 rounded-full">
              FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-3">
              {lang === 'th' ? 'คำถามที่พบบ่อยก่อนเดินทาง' : 'Frequently Asked Questions'}
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#F8FBFE] border border-[#DCE7F2] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#0F172A] hover:bg-[#F0F7FF] transition-colors cursor-pointer"
                  >
                    <span>{faq.question[lang]}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0B4F8C] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-[#E2ECF5] bg-white pt-3.5">
                      {faq.answer[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
