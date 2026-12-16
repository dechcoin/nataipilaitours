import { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Language, PickupZoneId, TourId, TourMode } from '../types';
import { PICKUP_ZONES, TOUR_PACKAGES } from '../data/toursData';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  BookingDraft,
  buildBookingMessage,
  calculateBookingPrice,
  formatTHB,
} from '../utils/pricing';

interface BookingSectionProps {
  lang: Language;
  draft: BookingDraft;
  onChangeDraft: (patch: Partial<BookingDraft>) => void;
}

export function BookingSection({ lang, draft, onChangeDraft }: BookingSectionProps) {
  const [copied, setCopied] = useState(false);

  const selectedTour = useMemo(
    () => TOUR_PACKAGES.find((t) => t.id === draft.tourId) ?? TOUR_PACKAGES[1],
    [draft.tourId]
  );

  const selectedZone = useMemo(
    () => PICKUP_ZONES.find((z) => z.id === draft.pickupZoneId) ?? PICKUP_ZONES[0],
    [draft.pickupZoneId]
  );

  const price = useMemo(
    () => calculateBookingPrice(selectedTour, selectedZone, draft),
    [selectedTour, selectedZone, draft]
  );

  const bookingMessage = useMemo(
    () => buildBookingMessage(lang, selectedTour, selectedZone, draft, price),
    [lang, selectedTour, selectedZone, draft, price]
  );

  const whatsappHref = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    bookingMessage
  )}`;

  const emailSubject =
    lang === 'th'
      ? `สอบถาม/จองทัวร์: ${selectedTour.title.th} (${draft.date || 'ยังไม่ระบุวัน'})`
      : `Tour Inquiry: ${selectedTour.title.en} (${draft.date || 'Flexible Date'})`;

  const emailHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(bookingMessage)}`;

  const handleCopyForLine = async () => {
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      window.prompt(
        lang === 'th' ? 'คัดลอกข้อความนี้ส่งทาง LINE:' : 'Copy this summary for LINE:',
        bookingMessage
      );
    }
  };

  const now = new Date();
  const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;

  return (
    <section id="booking" className="scroll-mt-16 sm:scroll-mt-20 pt-8 pb-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B4F8C] bg-[#EBF4FC] border border-[#D5E8FA] px-3.5 py-1.5 rounded-full mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
          <span>{lang === 'th' ? 'คำนวณราคา & จองทัวร์ทันที' : 'Instant Price Estimator & Booking'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A]">
          {lang === 'th' ? 'วางแผนทริปและเช็กราคาได้ทันที' : 'Plan Your Trip & Book Direct'}
        </h2>
        <p className="mt-3 text-[#475569] text-sm sm:text-base">
          {lang === 'th'
            ? 'เลือกแพ็กเกจ จำนวนผู้เดินทาง และจุดรับส่ง ระบบจะสรุปราคาประเมินให้ทันที ส่งข้อความยืนยันเข้า WhatsApp หรือ LINE เพื่อเช็กคิวว่างได้โดยยังไม่ต้องโอนเงินก่อน'
            : 'Customize your package, travel date, and hotel pickup area for an instant price breakdown. Send your inquiry via WhatsApp, LINE, or Email—no upfront online payment required.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE7F2] shadow-md space-y-6">
          {/* 1. Package Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-2.5">
              1. {lang === 'th' ? 'เลือกแพ็กเกจทัวร์' : 'Select Tour Package'}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {TOUR_PACKAGES.map((pkg) => {
                const active = draft.tourId === pkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onChangeDraft({
                        tourId: pkg.id as TourId,
                        acRaftUpgrade: pkg.hasOvernight ? draft.acRaftUpgrade : false,
                      })
                    }
                    className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                      active
                        ? 'border-[#0B4F8C] bg-[#F0F7FF] text-[#0F172A] shadow-sm'
                        : 'border-[#E2ECF5] bg-white hover:border-[#0D9488]/50 text-[#334155]'
                    }`}
                  >
                    <div
                      className={`text-xs font-bold ${
                        active ? 'text-[#0B4F8C]' : 'text-[#0D9488]'
                      }`}
                    >
                      {pkg.duration[lang]}
                    </div>
                    <div className="text-sm font-semibold mt-1 line-clamp-2 leading-snug">
                      {pkg.title[lang]}
                    </div>
                    <div className="text-xs font-bold text-[#0B4F8C] mt-2">
                      {formatTHB(pkg.pricing.joinAdult)}+
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Tour Mode (Join vs Private) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-2.5">
              2. {lang === 'th' ? 'รูปแบบการเดินทาง' : 'Tour Style'}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  {
                    id: 'join' as TourMode,
                    title: lang === 'th' ? 'Join-in Tour (จอยทัวร์กลุ่มเล็ก)' : 'Join-in Small Group',
                    desc:
                      lang === 'th'
                        ? `คุ้มค่า เริ่มต้น ${formatTHB(selectedTour.pricing.joinAdult)}/ท่าน`
                        : `Best value from ${formatTHB(selectedTour.pricing.joinAdult)}/adult`,
                  },
                  {
                    id: 'private' as TourMode,
                    title: lang === 'th' ? 'Private VIP Tour (เหมาส่วนตัว)' : 'Private VIP Tour',
                    desc:
                      lang === 'th'
                        ? 'รถตู้ + เรือหางยาวส่วนตัว ปรับเวลาได้ตามใจ'
                        : 'Dedicated VIP van + private longtail boat & flexible pace',
                  },
                ] as const
              ).map((option) => {
                const active = draft.mode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeDraft({ mode: option.id })}
                    className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      active
                        ? 'border-[#0B4F8C] bg-[#F0F7FF]'
                        : 'border-[#E2ECF5] bg-white hover:border-[#0D9488]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#0F172A]">{option.title}</span>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          active ? 'border-[#0B4F8C] bg-[#0B4F8C]' : 'border-[#CBD5E1]'
                        }`}
                      >
                        {active && <Check className="w-3 h-3 text-white stroke-[3]" />}
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] mt-1">{option.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Date & Guests */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="booking-date"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-2"
              >
                <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
                {lang === 'th' ? 'วันที่เดินทาง' : 'Travel Date'}
              </label>
              <input
                id="booking-date"
                type="date"
                min={todayISO}
                value={draft.date}
                onChange={(e) => onChangeDraft({ date: e.target.value })}
                className="w-full rounded-xl border border-[#DCE7F2] bg-[#F8FBFE] px-3.5 py-2.5 text-sm font-medium focus:border-[#0B4F8C] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-2">
                <Users className="w-3.5 h-3.5 text-[#0D9488]" />
                {lang === 'th' ? 'ผู้ใหญ่ (12+ ปี)' : 'Adults (12+ yrs)'}
              </span>
              <div className="flex items-center justify-between rounded-xl border border-[#DCE7F2] bg-[#F8FBFE] px-1.5 py-1">
                <button
                  type="button"
                  onClick={() => onChangeDraft({ adults: Math.max(1, draft.adults - 1) })}
                  className="w-10 h-10 rounded-lg bg-white border border-[#DCE7F2] flex items-center justify-center hover:bg-[#0B4F8C] hover:text-white transition-colors cursor-pointer"
                  aria-label="Decrease adults"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-[#0B4F8C] text-base">{draft.adults}</span>
                <button
                  type="button"
                  onClick={() => onChangeDraft({ adults: Math.min(20, draft.adults + 1) })}
                  className="w-10 h-10 rounded-lg bg-white border border-[#DCE7F2] flex items-center justify-center hover:bg-[#0B4F8C] hover:text-white transition-colors cursor-pointer"
                  aria-label="Increase adults"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div>
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-2">
                <Users className="w-3.5 h-3.5 text-[#0D9488]" />
                {lang === 'th' ? 'เด็ก (4–11 ปี)' : 'Children (4–11)'}
              </span>
              <div className="flex items-center justify-between rounded-xl border border-[#DCE7F2] bg-[#F8FBFE] px-1.5 py-1">
                <button
                  type="button"
                  onClick={() => onChangeDraft({ children: Math.max(0, draft.children - 1) })}
                  className="w-10 h-10 rounded-lg bg-white border border-[#DCE7F2] flex items-center justify-center hover:bg-[#0B4F8C] hover:text-white transition-colors cursor-pointer"
                  aria-label="Decrease children"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-[#0B4F8C] text-base">{draft.children}</span>
                <button
                  type="button"
                  onClick={() => onChangeDraft({ children: Math.min(15, draft.children + 1) })}
                  className="w-10 h-10 rounded-lg bg-white border border-[#DCE7F2] flex items-center justify-center hover:bg-[#0B4F8C] hover:text-white transition-colors cursor-pointer"
                  aria-label="Increase children"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 4. Pickup Zone & Hotel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-pickup-zone"
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-2"
              >
                <MapPin className="w-3.5 h-3.5 text-[#0D9488]" />
                {lang === 'th' ? 'โซนรับส่ง' : 'Pickup Area'}
              </label>
              <select
                id="booking-pickup-zone"
                value={draft.pickupZoneId}
                onChange={(e) => onChangeDraft({ pickupZoneId: e.target.value as PickupZoneId })}
                className="w-full rounded-xl border border-[#DCE7F2] bg-[#F8FBFE] px-3.5 py-2.5 text-sm font-medium focus:border-[#0B4F8C] focus:bg-white focus:outline-none"
              >
                {PICKUP_ZONES.map((z) => {
                  const feeHint = z.isFree
                    ? lang === 'th'
                      ? '(รับส่งฟรี)'
                      : '(FREE)'
                    : draft.mode === 'private'
                      ? `(+${formatTHB(z.privateSurchargePerVan)})`
                      : `(+${formatTHB(z.joinSurchargePerPerson)}/${lang === 'th' ? 'ท่าน' : 'pax'})`;
                  return (
                    <option key={z.id} value={z.id}>
                      {z.name[lang]} {feeHint}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-hotel"
                className="block text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-2"
              >
                {lang === 'th' ? 'ชื่อโรงแรม / วิลล่า / ไฟล์ทบิน' : 'Hotel / Villa Name (or Flight)'}
              </label>
              <input
                id="booking-hotel"
                type="text"
                value={draft.hotelName}
                onChange={(e) => onChangeDraft({ hotelName: e.target.value })}
                placeholder={
                  lang === 'th'
                    ? 'เช่น Aleenta Natai, สนามบินภูเก็ต...'
                    : 'e.g. Iniala Natai, Phuket Airport...'
                }
                className="w-full rounded-xl border border-[#DCE7F2] bg-[#F8FBFE] px-3.5 py-2.5 text-sm focus:border-[#0B4F8C] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Optional Luxury AC Raft Upgrade */}
          {selectedTour.hasOvernight && selectedTour.pricing.acRaftUpgradePerPerson && (
            <label className="flex items-start gap-3 p-4 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] cursor-pointer">
              <input
                type="checkbox"
                checked={draft.acRaftUpgrade}
                onChange={(e) => onChangeDraft({ acRaftUpgrade: e.target.checked })}
                className="mt-1 w-4 h-4 accent-[#0B4F8C] rounded"
              />
              <div className="text-sm">
                <div className="font-bold text-[#0F172A]">
                  {lang === 'th'
                    ? `อัปเกรดเป็นแพแอร์หรูมีห้องน้ำในตัว (+${formatTHB(selectedTour.pricing.acRaftUpgradePerPerson)}/ท่าน)`
                    : `Upgrade to Luxury Air-Conditioned Raft House (+${formatTHB(selectedTour.pricing.acRaftUpgradePerPerson)}/guest)`}
                </div>
                <div className="text-xs text-[#475569] mt-0.5">
                  {lang === 'th'
                    ? 'พักสบายยิ่งขึ้นด้วยห้องแอร์ส่วนตัวพร้อมระเบียงชมวิวทะเลสาบ'
                    : 'Enjoy extra comfort with en-suite bathroom, A/C & private lakefront deck.'}
                </div>
              </div>
            </label>
          )}

          {/* Guest Name & Special Request */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-guest-name"
                className="block text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-2"
              >
                {lang === 'th' ? 'ชื่อผู้ติดต่อ' : 'Your Name'}
              </label>
              <input
                id="booking-guest-name"
                type="text"
                value={draft.guestName}
                onChange={(e) => onChangeDraft({ guestName: e.target.value })}
                placeholder={lang === 'th' ? 'ชื่อเล่น หรือ ชื่อ-นามสกุล' : 'Your full name'}
                className="w-full rounded-xl border border-[#DCE7F2] bg-[#F8FBFE] px-3.5 py-2.5 text-sm focus:border-[#0B4F8C] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="booking-special-request"
                className="block text-xs font-bold uppercase tracking-wider text-[#0B4F8C] mb-2"
              >
                {lang === 'th' ? 'ความต้องการเพิ่มเติม (ถ้ามี)' : 'Special Requests (Optional)'}
              </label>
              <input
                id="booking-special-request"
                type="text"
                value={draft.specialRequest}
                onChange={(e) => onChangeDraft({ specialRequest: e.target.value })}
                placeholder={
                  lang === 'th'
                    ? 'อาหารมังสวิรัติ / ฮาลาล / ส่งสนามบิน...'
                    : 'Vegetarian / Halal food, airport drop-off...'
                }
                className="w-full rounded-xl border border-[#DCE7F2] bg-[#F8FBFE] px-3.5 py-2.5 text-sm focus:border-[#0B4F8C] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Right: Sticky Live Price Summary Card (Signature Blue-Teal Gradient Header + Clean White Body) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-3xl overflow-hidden shadow-xl border border-[#DCE7F2]">
          {/* Signature Gradient Header */}
          <div className="bg-gradient-to-r from-[#0B4F8C] via-[#0B6E99] to-[#0D9488] p-6 text-white">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                  {lang === 'th' ? 'ราคาประเมินรวม' : 'Estimated Total'}
                </span>
                <div className="text-3xl sm:text-4xl font-bold tracking-tight mt-0.5">
                  {formatTHB(price.total)}
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#F59E0B] text-white text-xs font-bold shadow-sm shrink-0">
                {price.totalGuests}{' '}
                {lang === 'th' ? 'ท่าน' : price.totalGuests === 1 ? 'Guest' : 'Guests'}
              </span>
            </div>
            <p className="text-sm font-medium text-white/95 mt-2 leading-snug">
              {selectedTour.title[lang]}
            </p>
          </div>

          {/* Breakdown & Buttons */}
          <div className="p-6 space-y-5">
            <div className="space-y-3 text-sm pb-4 border-b border-[#EBF2F8]">
              <div className="flex justify-between gap-3 text-[#334155]">
                <span>
                  {draft.mode === 'private' ? 'Private VIP Tour' : 'Join-in Tour'} (
                  {price.totalGuests}{' '}
                  {lang === 'th' ? 'ท่าน' : price.totalGuests === 1 ? 'guest' : 'guests'})
                </span>
                <span className="font-bold text-[#0F172A] shrink-0">
                  {formatTHB(price.tourSubtotal)}
                </span>
              </div>

              <div className="flex justify-between gap-3 text-[#334155]">
                <span>
                  {lang === 'th' ? 'รถรับส่ง:' : 'Transfer:'} {selectedZone.name[lang]}
                </span>
                <span className="font-bold text-[#0D9488] shrink-0">
                  {price.transferFee === 0
                    ? lang === 'th'
                      ? 'ฟรี ฿0'
                      : 'FREE ฿0'
                    : `+${formatTHB(price.transferFee)}`}
                </span>
              </div>

              {price.acUpgradeFee > 0 && (
                <div className="flex justify-between gap-3 text-[#334155]">
                  <span>{lang === 'th' ? 'อัปเกรดแพแอร์หรู' : 'Luxury AC Raft Upgrade'}</span>
                  <span className="font-bold text-[#0F172A] shrink-0">
                    +{formatTHB(price.acUpgradeFee)}
                  </span>
                </div>
              )}

              <div className="flex justify-between gap-3 text-xs text-[#64748B] pt-1">
                <span>{lang === 'th' ? 'เวลารับโดยประมาณ' : 'Est. Pickup Time'}</span>
                <span className="font-semibold text-[#0B4F8C] shrink-0">
                  {selectedZone.pickupWindow}
                </span>
              </div>
            </div>

            <p className="text-xs text-[#64748B] leading-relaxed bg-[#F8FBFE] p-3 rounded-xl border border-[#E2ECF5]">
              {lang === 'th'
                ? '* ไม่รวมค่าธรรมเนียมอุทยานแห่งชาติ (คนไทย 40฿ / ต่างชาติ 300฿) • ยังไม่ต้องชำระเงินตอนนี้ เช็กคิวรถและแพว่างทางแชทก่อนครับ'
                : '* Excludes National Park fee (300 THB foreign adult / 150 THB child). No payment now—confirm availability first.'}
            </p>

            {/* Dispatch Buttons */}
            <div className="space-y-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <MessageCircle className="w-5 h-5" />
                <span>
                  {lang === 'th'
                    ? 'ส่งจองผ่าน WhatsApp (ตอบไวสุด)'
                    : 'Send Booking via WhatsApp'}
                </span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={SITE_CONFIG.contact.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCopyForLine}
                  className="py-3 px-3 rounded-xl bg-[#06C755] hover:bg-[#05B34C] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'th' ? 'ทัก LINE OA' : 'LINE Official'}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyForLine}
                  className="py-3 px-3 rounded-xl bg-[#EBF4FC] hover:bg-[#D8EAF9] text-[#0B4F8C] font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#0D9488]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>
                    {copied
                      ? lang === 'th'
                        ? 'คัดลอกแล้ว!'
                        : 'Copied!'
                      : lang === 'th'
                        ? 'คัดลอกใบจอง'
                        : 'Copy Summary'}
                  </span>
                </button>
              </div>

              <a
                href={emailHref}
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#F8FBFE] border border-[#DCE7F2] text-[#334155] font-medium text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#0B4F8C]" />
                <span>
                  {lang === 'th' ? 'ส่งรายละเอียดทางอีเมล' : 'Or Send Inquiry via Email'}
                </span>
              </a>
            </div>

            <div className="pt-3 border-t border-[#EBF2F8] flex items-center gap-2 text-xs text-[#475569]">
              <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" />
              <span>
                {lang === 'th'
                  ? 'จองตรงกับบริษัทท้องถิ่นในพังงา ไม่ผ่านนายหน้า ราคาโปร่งใส'
                  : 'Book direct with a licensed Phang Nga operator—zero OTA commission.'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
