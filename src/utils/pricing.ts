import { Language, PickupZone, TourMode, TourPackage } from '../types';

export interface BookingDraft {
  tourId: TourPackage['id'];
  mode: TourMode;
  date: string;
  adults: number;
  children: number;
  pickupZoneId: PickupZone['id'];
  hotelName: string;
  guestName: string;
  acRaftUpgrade: boolean;
  specialRequest: string;
}

export interface PriceBreakdown {
  tourSubtotal: number;
  transferFee: number;
  acUpgradeFee: number;
  total: number;
  totalGuests: number;
}

export function calculateBookingPrice(
  tour: TourPackage,
  zone: PickupZone,
  draft: BookingDraft
): PriceBreakdown {
  const adults = Math.max(1, draft.adults);
  const children = Math.max(0, draft.children);
  const totalGuests = adults + children;

  let tourSubtotal = 0;

  if (draft.mode === 'join') {
    tourSubtotal = adults * tour.pricing.joinAdult + children * tour.pricing.joinChild;
  } else {
    // Private VIP: base rate covers up to 2 guests (adults prioritized, then children)
    const coveredByBase = Math.min(2, totalGuests);
    const extraAdults = Math.max(0, adults - coveredByBase);
    const remainingBaseSlots = Math.max(0, coveredByBase - adults);
    const extraChildren = Math.max(0, children - remainingBaseSlots);
    tourSubtotal =
      tour.pricing.privateBaseTwo +
      extraAdults * tour.pricing.privateExtraAdult +
      extraChildren * tour.pricing.privateExtraChild;
  }

  const transferFee =
    draft.mode === 'join'
      ? zone.joinSurchargePerPerson * totalGuests
      : zone.privateSurchargePerVan;

  const acUpgradeFee =
    tour.hasOvernight && draft.acRaftUpgrade && tour.pricing.acRaftUpgradePerPerson
      ? tour.pricing.acRaftUpgradePerPerson * totalGuests
      : 0;

  return {
    tourSubtotal,
    transferFee,
    acUpgradeFee,
    total: tourSubtotal + transferFee + acUpgradeFee,
    totalGuests,
  };
}

export function formatTHB(amount: number): string {
  return `฿${amount.toLocaleString('en-US')}`;
}

export function buildBookingMessage(
  lang: Language,
  tour: TourPackage,
  zone: PickupZone,
  draft: BookingDraft,
  price: PriceBreakdown
): string {
  const dateText = draft.date || (lang === 'th' ? 'ยังไม่ระบุวันที่' : 'Flexible / TBD');
  const hotelText = draft.hotelName.trim() || (lang === 'th' ? 'ยังไม่ระบุโรงแรม' : 'TBD');
  const nameText = draft.guestName.trim() || (lang === 'th' ? 'ลูกค้า' : 'Guest');
  const modeLabel =
    draft.mode === 'private'
      ? lang === 'th'
        ? 'Private VIP Tour (เหมาส่วนตัว)'
        : 'Private VIP Tour'
      : lang === 'th'
        ? 'Join-in Tour (จอยทัวร์กลุ่มเล็ก)'
        : 'Join-in Small Group Tour';

  if (lang === 'th') {
    const lines = [
      '🌿 สอบถาม / ขอจองทัวร์ — นาใต้ ปิหลาย ทัวร์',
      '--------------------------------',
      `📌 แพ็กเกจ: ${tour.title.th}`,
      `🚐 รูปแบบ: ${modeLabel}`,
      `📅 วันเดินทาง: ${dateText}`,
      `👥 จำนวนผู้เดินทาง: ผู้ใหญ่ ${draft.adults} ท่าน${draft.children > 0 ? `, เด็ก ${draft.children} ท่าน` : ''}`,
      `📍 โซนรับส่ง: ${zone.name.th} (เวลารับโดยประมาณ ${zone.pickupWindow})`,
      `🏨 โรงแรม / ที่พัก: ${hotelText}`,
    ];
    if (tour.hasOvernight && draft.acRaftUpgrade) {
      lines.push(`✨ อัปเกรด: แพแอร์หรู (+${formatTHB(price.acUpgradeFee)})`);
    }
    if (draft.specialRequest.trim()) {
      lines.push(`📝 หมายเหตุเพิ่มเติม: ${draft.specialRequest.trim()}`);
    }
    lines.push(
      '--------------------------------',
      `💰 ราคาประเมินรวม: ${formatTHB(price.total)} (ยังไม่รวมค่าธรรมเนียมอุทยานฯ)`,
      `👤 ชื่อผู้ติดต่อ: ${nameText}`,
      '',
      'รบกวนช่วยเช็กคิวรถและห้องว่างให้หน่อยครับ/ค่ะ 🙏'
    );
    return lines.join('\n');
  }

  const lines = [
    '🌿 Tour Booking Inquiry — Natai Pilai Tour & Transport',
    '--------------------------------',
    `📌 Package: ${tour.title.en}`,
    `🚐 Tour Type: ${modeLabel}`,
    `📅 Preferred Date: ${dateText}`,
    `👥 Guests: ${draft.adults} Adult(s)${draft.children > 0 ? `, ${draft.children} Child(ren)` : ''}`,
    `📍 Pickup Area: ${zone.name.en} (Est. pickup ${zone.pickupWindow})`,
    `🏨 Hotel / Villa: ${hotelText}`,
  ];
  if (tour.hasOvernight && draft.acRaftUpgrade) {
    lines.push(`✨ Add-on: Luxury AC Raft House Upgrade (+${formatTHB(price.acUpgradeFee)})`);
  }
  if (draft.specialRequest.trim()) {
    lines.push(`📝 Special Notes: ${draft.specialRequest.trim()}`);
  }
  lines.push(
    '--------------------------------',
    `💰 Estimated Total: ${formatTHB(price.total)} (excl. National Park fee)`,
    `👤 Contact Name: ${nameText}`,
    '',
    'Please let me know availability for this date. Thank you!'
  );
  return lines.join('\n');
}
