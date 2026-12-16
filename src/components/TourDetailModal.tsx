import { useEffect } from 'react';
import { CheckCircle2, Clock, X, XCircle } from 'lucide-react';
import { Language, TourPackage } from '../types';
import { formatTHB } from '../utils/pricing';

interface TourDetailModalProps {
  tour: TourPackage | null;
  lang: Language;
  onClose: () => void;
  onBookTour: (tourId: TourPackage['id']) => void;
}

export function TourDetailModal({ tour, lang, onClose, onBookTour }: TourDetailModalProps) {
  useEffect(() => {
    if (!tour) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [tour, onClose]);

  if (!tour) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-[#0F172A]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-[#F6FAFD] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#DCE7F2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Hero Image */}
        <div className="relative h-64 sm:h-72 w-full">
          <img
            src={tour.image}
            alt={tour.title[lang]}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B4F8C]/90 via-[#0B4F8C]/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0F172A]/55 hover:bg-[#0F172A]/75 backdrop-blur-md text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-white">
            <span className="inline-block px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-bold mb-2 shadow-sm">
              {tour.duration[lang]}
            </span>
            <h3 id="tour-modal-title" className="text-2xl sm:text-3xl font-bold leading-tight">
              {tour.title[lang]}
            </h3>
            <p className="text-sm text-white/90 mt-1">{tour.subtitle[lang]}</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-7">
          {/* Pricing Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white p-4 border border-[#DCE7F2]">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                {lang === 'th' ? 'จอยทัวร์ (Join-in Small Group)' : 'Join-in Small Group'}
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-[#0B4F8C]">
                  {formatTHB(tour.pricing.joinAdult)}
                </span>
                <span className="text-xs text-[#475569]">
                  / {lang === 'th' ? 'ผู้ใหญ่' : 'Adult'} • {formatTHB(tour.pricing.joinChild)} /{' '}
                  {lang === 'th' ? 'เด็ก' : 'Child'}
                </span>
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-r from-[#0B4F8C] to-[#0D9488] p-4 text-white">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/85">
                {lang === 'th' ? 'ไพรเวททัวร์ (Private VIP)' : 'Private VIP Tour'}
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">
                  {formatTHB(tour.pricing.privateBaseTwo)}
                </span>
                <span className="text-xs text-white/90">
                  {lang === 'th'
                    ? `(สำหรับ 2 ท่าน • เพิ่มท่านละ ${formatTHB(tour.pricing.privateExtraAdult)})`
                    : `(Up to 2 guests • +${formatTHB(tour.pricing.privateExtraAdult)}/extra adult)`}
                </span>
              </div>
            </div>
          </div>

          {/* Itinerary */}
          <div>
            <h4 className="text-xl font-bold text-[#0F172A] mb-4">
              {lang === 'th' ? 'กำหนดการเดินทาง (Itinerary)' : 'Detailed Itinerary'}
            </h4>
            <div className="space-y-5">
              {tour.itinerary.map((day, idx) => (
                <div key={idx} className="rounded-2xl bg-white p-5 border border-[#DCE7F2]">
                  <div className="flex flex-wrap items-center gap-2 mb-4 pb-3 border-b border-[#EBF2F8]">
                    <span className="px-3 py-1 rounded-full bg-[#EBF4FC] text-[#0B4F8C] text-xs font-bold">
                      {day.dayLabel[lang]}
                    </span>
                    <span className="font-semibold text-[#0F172A]">{day.title[lang]}</span>
                  </div>
                  <ul className="space-y-3.5">
                    {day.items.map((step, i) => (
                      <li key={i} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3.5 text-sm">
                        <div className="flex items-center gap-1.5 text-[#0D9488] font-semibold shrink-0 sm:w-32">
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span>{step.time}</span>
                        </div>
                        <p className="text-[#334155] leading-relaxed">{step.activity[lang]}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Included / Excluded */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#EEFBF9] p-5 border border-[#C9EFE9]">
              <h5 className="font-bold text-[#0D9488] mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                {lang === 'th' ? 'อัตรานี้รวม' : 'What’s Included'}
              </h5>
              <ul className="space-y-2 text-sm text-[#334155]">
                {tour.included.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#0D9488] font-bold mt-0.5">•</span>
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#FFFBEB] p-5 border border-[#FDE68A]">
              <h5 className="font-bold text-[#B45309] mb-3 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-[#D97706]" />
                {lang === 'th' ? 'อัตรานี้ไม่รวม' : 'Not Included'}
              </h5>
              <ul className="space-y-2 text-sm text-[#334155]">
                {tour.excluded.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#D97706] font-bold mt-0.5">•</span>
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#DCE7F2]">
            <p className="text-xs text-[#64748B]">
              {lang === 'th'
                ? '* กำหนดการอาจปรับเปลี่ยนตามสภาพอากาศและระดับน้ำเพื่อความปลอดภัยสูงสุดของลูกค้า'
                : '* Itinerary timing may adjust slightly depending on weather & lake conditions for your safety.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onBookTour(tour.id);
                onClose();
              }}
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0B4F8C] hover:bg-[#093F70] text-white font-semibold text-sm transition-colors shadow-md cursor-pointer"
            >
              {lang === 'th' ? 'เลือกจองแพ็กเกจนี้ →' : 'Book This Package →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
