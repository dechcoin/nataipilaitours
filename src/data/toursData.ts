import { PickupZone, TourPackage, BilingualText } from '../types';

export const PICKUP_ZONES: PickupZone[] = [
  {
    id: 'natai',
    name: {
      th: 'นาใต้ / โคกกลอย / ปิหลาย (พังงา)',
      en: 'Natai Beach / Khok Kloi / Pilai',
    },
    areas: {
      th: 'หาดนาใต้, หาดปิหลาย, โคกกลอย, สะพานสารสิน',
      en: 'Natai Beach, Pilai Beach, Khok Kloi, Sarasin Bridge',
    },
    pickupWindow: '06:45 – 07:15',
    driveTime: {
      th: 'เดินทางประมาณ 1 ชม. 45 นาที',
      en: 'Approx. 1h 45m scenic drive',
    },
    joinSurchargePerPerson: 0,
    privateSurchargePerVan: 0,
    isFree: true,
  },
  {
    id: 'khaolak',
    name: {
      th: 'เขาหลัก / ตะกั่วป่า (พังงา)',
      en: 'Khao Lak / Phang Nga',
    },
    areas: {
      th: 'นางทอง, บางเนียง, คึกคัก, ปะการัง, ท้ายเหมือง',
      en: 'Nang Thong, Bang Niang, Khuk Khak, Pakarang, Thai Mueang',
    },
    pickupWindow: '07:00 – 07:30',
    driveTime: {
      th: 'เดินทางประมาณ 1 ชม. 30 นาที',
      en: 'Approx. 1h 30m scenic drive',
    },
    joinSurchargePerPerson: 0,
    privateSurchargePerVan: 0,
    isFree: true,
  },
  {
    id: 'phuket_north',
    name: {
      th: 'ภูเก็ตโซนเหนือ / สนามบินภูเก็ต',
      en: 'North Phuket & Phuket Airport',
    },
    areas: {
      th: 'สนามบินภูเก็ต (HKT), ไม้ขาว, ในยาง, ในทอน, ลายัน, บางเทา',
      en: 'Phuket Airport (HKT), Mai Khao, Nai Yang, Nai Thon, Bang Tao',
    },
    pickupWindow: '06:15 – 06:45',
    driveTime: {
      th: 'เดินทางประมาณ 2 ชม. 15 นาที',
      en: 'Approx. 2h 15m scenic drive',
    },
    joinSurchargePerPerson: 200,
    privateSurchargePerVan: 500,
  },
  {
    id: 'phuket_south',
    name: {
      th: 'ภูเก็ตโซนหลัก (ป่าตอง / กะตะ / เมือง)',
      en: 'Phuket Main Beaches & Town',
    },
    areas: {
      th: 'ป่าตอง, กะตะ, กะรน, กมลา, สุรินทร์, ตัวเมืองภูเก็ต, ราไวย์',
      en: 'Patong, Kata, Karon, Kamala, Surin, Phuket Town, Rawai',
    },
    pickupWindow: '05:45 – 06:15',
    driveTime: {
      th: 'เดินทางประมาณ 2 ชม. 45 นาที',
      en: 'Approx. 2h 45m scenic drive',
    },
    joinSurchargePerPerson: 400,
    privateSurchargePerVan: 1000,
  },
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'day-trip',
    badge: {
      th: 'ยอดนิยมสำหรับคนมีเวลาน้อย',
      en: 'Most Popular Day Escape',
    },
    duration: {
      th: 'ไป-กลับ 1 วัน (Day Trip)',
      en: 'Full-Day Trip (1 Day)',
    },
    title: {
      th: 'เดย์ทริป เขื่อนเชี่ยวหลาน กุ้ยหลินเมืองไทย',
      en: 'Cheow Lan Lake Emerald Day Escape',
    },
    subtitle: {
      th: 'ล่องเรือหางยาวชมเขาสามเกลอ • พายคายัค • อาหารไทยปักษ์ใต้บนแพ',
      en: 'Longtail Cruise to Guilin Rock • Kayaking • Floating Raft Lunch',
    },
    description: {
      th: 'สัมผัสความมหัศจรรย์ของผืนน้ำสีมรกตและภูเขาหินปูนสูงตระหง่านแห่งเขื่อนรัชชประภา (เชี่ยวหลาน) เดินทางสะดวกสบายด้วยรถตู้ VIP รับส่งถึงหน้าโรงแรมในพังงาและภูเก็ต ครบทุกไฮไลต์ในวันเดียว',
      en: 'Experience the breathtaking emerald waters and towering limestone karsts of Cheow Lan Lake in a single unforgettable day. Seamless VIP minivan pickup directly from your hotel in Phang Nga or Phuket.',
    },
    image: '/images/daytrip-guilin.jpg',
    hasOvernight: false,
    pricing: {
      joinAdult: 2600,
      joinChild: 1900,
      privateBaseTwo: 7900,
      privateExtraAdult: 1400,
      privateExtraChild: 1000,
    },
    highlights: [
      {
        th: 'ล่องเรือหางยาวส่วนตัว/กลุ่มเล็ก ชมเขาสามเกลอ (กุ้ยหลินเมืองไทย)',
        en: 'Scenic longtail boat cruise to iconic Three Brothers (Guilin of Thailand)',
      },
      {
        th: 'พักผ่อน เล่นน้ำใส และพายเรือคายัคฟรีที่แพกลางน้ำ',
        en: 'Swim in crystal emerald water & enjoy complimentary kayaking at a floating raft house',
      },
      {
        th: 'สำรวจถ้ำปะการัง หรือ ถ้ำประกายเพชร (ตามฤดูกาลและระดับน้ำ)',
        en: 'Guided exploration of Coral Cave or Diamond Cave (seasonal)',
      },
      {
        th: 'อิ่มอร่อยกับเซ็ตอาหารไทยปักษ์ใต้สดใหม่กลางเขื่อน',
        en: 'Authentic freshly cooked Southern Thai lunch served on the lake',
      },
    ],
    included: [
      {
        th: 'รถตู้ VIP แอร์เย็นรับส่งไป-กลับจากโรงแรม',
        en: 'Round-trip air-conditioned VIP minivan transfer from your hotel',
      },
      {
        th: 'เรือหางยาวนำเที่ยวพร้อมคนขับท้องถิ่นชำนาญเส้นทาง',
        en: 'Traditional Thai longtail boat with experienced local captain',
      },
      {
        th: 'ไกด์นำเที่ยวท้องถิ่นพูดภาษาไทย/อังกฤษ',
        en: 'Licensed local English & Thai speaking tour guide',
      },
      {
        th: 'อาหารกลางวัน 1 มื้อ + ผลไม้ตามฤดูกาล + น้ำดื่มและเครื่องดื่มเย็น',
        en: 'Thai set lunch + seasonal tropical fruits + drinking water & soft drinks',
      },
      {
        th: 'เสื้อชูชีพ อุปกรณ์พายคายัค และประกันอุบัติเหตุการเดินทาง',
        en: 'Life jackets, kayaks at raft house & comprehensive travel insurance',
      },
    ],
    excluded: [
      {
        th: 'ค่าธรรมเนียมอุทยานแห่งชาติ (คนไทย ผู้ใหญ่ 40฿ / ต่างชาติ 300฿)',
        en: 'National Park admission fee (Foreigner 300 THB adult / 150 THB child; Thai 40 THB)',
      },
      {
        th: 'ค่าทิปไกด์และคนขับรถ (ตามความพึงพอใจ)',
        en: 'Personal expenses & gratuities for guide/driver (optional)',
      },
    ],
    itinerary: [
      {
        dayLabel: { th: 'ตารางเวลา (1 วัน)', en: 'Full-Day Schedule' },
        title: { th: 'พังงา / ภูเก็ต → เขื่อนเชี่ยวหลาน', en: 'Phang Nga / Phuket → Cheow Lan Lake' },
        items: [
          {
            time: '06:00 – 07:15',
            activity: {
              th: 'รถตู้ VIP รับท่านจากโรงแรมที่พักในภูเก็ต / นาใต้ / เขาหลัก เดินทางสู่ จ.สุราษฎร์ธานี',
              en: 'VIP minivan pickup from your hotel in Phuket / Natai / Khao Lak and scenic drive to Surat Thani',
            },
          },
          {
            time: '09:30',
            activity: {
              th: 'ถึงท่าเรือเขื่อนรัชชประภา แวะถ่ายรูปจุดชมวิวสันเขื่อน และลงเรือหางยาวล่องสู่ใจกลางเขื่อนเชี่ยวหลาน',
              en: 'Arrive at Ratchaprapha Pier, photo stop at the dam viewpoint, and board your longtail boat',
            },
          },
          {
            time: '10:30',
            activity: {
              th: 'เช็กอินถ่ายรูปคู่ "เขาสามเกลอ" สัญลักษณ์กุ้ยหลินเมืองไทย พร้อมชมวิวผาหินปูนสุดอลังการ',
              en: 'Cruise past & photograph the famous Three Brothers limestone rocks ("Guilin of Thailand")',
            },
          },
          {
            time: '11:30',
            activity: {
              th: 'เดินป่าสั้นๆ และนั่งแพไม้ไผ่ข้ามทะเลใน 500 ไร่ ชมหินงอกหินย้อยรูปปะการังที่ถ้ำปะการัง',
              en: 'Easy rainforest walk & bamboo raft crossing to explore the stunning Coral Cave',
            },
          },
          {
            time: '13:00',
            activity: {
              th: 'รับประทานอาหารกลางวันอาหารพื้นเมืองปักษ์ใต้บนแพกลางน้ำ จากนั้นอิสระเล่นน้ำและพายเรือคายัค',
              en: 'Enjoy freshly prepared Southern Thai lunch at a floating raft house, followed by swimming & kayaking',
            },
          },
          {
            time: '15:30',
            activity: {
              th: 'ล่องเรือกลับสู่ท่าเรือ ขึ้นรถตู้ VIP เดินทางกลับสู่ที่พักในพังงาและภูเก็ตโดยสวัสดิภาพ (ถึงประมาณ 18:00 – 19:00 น.)',
              en: 'Scenic boat ride back to the pier and comfortable VIP transfer back to your hotel (approx. 18:00 – 19:00)',
            },
          },
        ],
      },
    ],
  },
  {
    id: '2d1n',
    badge: {
      th: 'ขายดีอันดับ 1 • แนะนำ',
      en: 'Best Seller • Recommended',
    },
    duration: {
      th: '2 วัน 1 คืน (2D1N)',
      en: '2 Days 1 Night (2D1N)',
    },
    title: {
      th: '2 วัน 1 คืน นอนแพกลางน้ำ เขื่อนเชี่ยวหลาน',
      en: 'Floating Raft House Sanctuary (2D1N)',
    },
    subtitle: {
      th: 'ตื่นรับหมอกยามเช้าบนผืนน้ำมรกต • ซาฟารีเรือหางยาวดูสัตว์ป่า • ครบ 4 มื้อ',
      en: 'Wake Up to Misty Emerald Water • Morning & Evening Wildlife Boat Safari • 4 Meals',
    },
    description: {
      th: 'ดื่มด่ำบรรยากาศเงียบสงบของป่าดึกดำบรรพ์ 160 ล้านปีอย่างแท้จริง นอนแพพักกลางน้ำชมดาว ตื่นเช้าล่องเรือชมทะเลหมอกและฟังเสียงชะนี–นกเงือกในธรรมชาติ พร้อมอาหารครบทุกมื้อและรถรับส่งถึงโรงแรม',
      en: 'Immerse yourself in one of the world’s oldest rainforests. Spend a magical night in a floating raft bungalow on Cheow Lan Lake, join sunset and misty sunrise wildlife safaris, kayak at your doorstep, and enjoy 4 authentic Thai meals.',
    },
    image: '/images/raft-house-2d1n.jpg',
    popular: true,
    hasOvernight: true,
    pricing: {
      joinAdult: 5500,
      joinChild: 4200,
      privateBaseTwo: 14900,
      privateExtraAdult: 3600,
      privateExtraChild: 2600,
      acRaftUpgradePerPerson: 1500,
    },
    highlights: [
      {
        th: 'พักแพกลางน้ำบรรยากาศพรีเมียม (เลือกได้ทั้งแพพัดลมมาตรฐาน หรืออัปเกรดแพแอร์หรู)',
        en: '1 Night in a scenic floating raft house (Standard Fan or Optional Luxury AC Upgrade)',
      },
      {
        th: 'ล่องเรือซาฟารียามเย็น และล่องเรือชมทะเลหมอก–ส่องนกเงือกยามเช้า',
        en: 'Evening wildlife spotting cruise & iconic Morning Mist Safari by longtail boat',
      },
      {
        th: 'เดินป่าเขาสกและสำรวจถ้ำปะการัง + ชมเขาสามเกลอ',
        en: 'Guided rainforest hike, Coral Cave exploration & Three Brothers rock',
      },
      {
        th: 'รวมอาหาร 4 มื้อ (กลางวัน เย็น เช้า กลางวัน) พร้อมพายคายัคไม่จำกัด',
        en: '4 delicious Thai meals included + unlimited kayaking & lake swimming',
      },
    ],
    included: [
      {
        th: 'รถตู้ VIP รับส่งไป-กลับจากโรงแรม (พังงา / เขาหลัก / ภูเก็ต)',
        en: 'Round-trip VIP air-conditioned minivan from Phang Nga / Khao Lak / Phuket',
      },
      {
        th: 'ที่พักแพกลางน้ำ 1 คืน พร้อมเรือหางยาวนำเที่ยวตลอดทริป',
        en: '1-night floating raft bungalow + all longtail boat excursions',
      },
      {
        th: 'อาหาร 4 มื้อ (กลางวัน 2, เย็น 1, เช้า 1) + ชา กาแฟ ผลไม้ น้ำดื่ม',
        en: '4 freshly prepared meals (2 Lunches, 1 Dinner, 1 Breakfast) + coffee, tea & fruits',
      },
      {
        th: 'ไกด์นำเที่ยวท้องถิ่น + เรือคายัค + เสื้อชูชีพ + ประกันอุบัติเหตุ',
        en: 'Local English/Thai guide + kayaks + life jackets + travel insurance',
      },
    ],
    excluded: [
      {
        th: 'ค่าธรรมเนียมอุทยานแห่งชาติ (คนไทย 40฿ / ต่างชาติ 300฿)',
        en: 'National Park fee (Foreigner 300 THB adult / 150 THB child; Thai 40 THB)',
      },
      {
        th: 'เครื่องดื่มแอลกอฮอล์ และค่าอัปเกรดแพแอร์ (เลือกเพิ่มได้ในฟอร์มจอง)',
        en: 'Alcoholic beverages & optional Luxury AC Raft House upgrade',
      },
    ],
    itinerary: [
      {
        dayLabel: { th: 'วันที่ 1', en: 'Day 1' },
        title: { th: 'เดินทางสู่เชี่ยวหลาน • กุ้ยหลินเมืองไทย • ซาฟารียามเย็น', en: 'Arrival • Guilin Rock • Evening Safari' },
        items: [
          {
            time: '06:30 – 07:30',
            activity: {
              th: 'รถตู้ VIP รับจากโรงแรมที่พัก มุ่งหน้าสู่ท่าเรือเขื่อนรัชชประภา',
              en: 'VIP minivan pickup from your hotel and drive to Ratchaprapha Dam Pier',
            },
          },
          {
            time: '10:00',
            activity: {
              th: 'ลงเรือหางยาวชมวิวเขาสามเกลอ และเดินทางเข้าเช็กอินที่แพพักกลางน้ำ',
              en: 'Longtail boat cruise to Three Brothers (Guilin of Thailand) & check-in at your floating raft house',
            },
          },
          {
            time: '12:30',
            activity: {
              th: 'รับประทานอาหารกลางวัน พักผ่อนตามอัธยาศัย เล่นน้ำหน้าห้องและพายคายัค',
              en: 'Southern Thai lunch at the raft restaurant, followed by leisure time, swimming & kayaking',
            },
          },
          {
            time: '15:00',
            activity: {
              th: 'กิจกรรมเดินป่าศึกษาธรรมชาติและเข้าชมถ้ำปะการัง หรือล่องเรือซาฟารีส่องสัตว์ป่ายามเย็น (ช้างป่า กวาง นกเงือก ค่างแว่น)',
              en: 'Guided jungle trek & Coral Cave or sunset boat safari to spot hornbills, monkeys & wild elephants',
            },
          },
          {
            time: '19:00',
            activity: {
              th: 'อาหารค่ำบรรยากาศสุดโรแมนติกริมน้ำ พักผ่อนฟังเสียงธรรมชาติกลางเขื่อน',
              en: 'Candlelit lakefront dinner and peaceful overnight stay on the floating raft house',
            },
          },
        ],
      },
      {
        dayLabel: { th: 'วันที่ 2', en: 'Day 2' },
        title: { th: 'ล่องเรือชมทะเลหมอกยามเช้า • เดินทางกลับ', en: 'Morning Mist Safari • Return Transfer' },
        items: [
          {
            time: '06:30',
            activity: {
              th: 'ล่องเรือซาฟารียามเช้า ชมไอหมอกลอยเหนือผิวน้ำและฟังเสียงชะนีร้องรับอรุณ',
              en: 'Early morning mist boat safari to watch waking wildlife and misty limestone peaks',
            },
          },
          {
            time: '08:30',
            activity: {
              th: 'รับประทานอาหารเช้า อิสระพายคายัคและถ่ายรูปเก็บความประทับใจก่อนเช็กเอาต์',
              en: 'Hearty breakfast at the raft house, final swim or kayak session before check-out',
            },
          },
          {
            time: '11:30',
            activity: {
              th: 'อาหารกลางวัน (หรือแวะรับประทานร้านอร่อยใกล้เขื่อน) จากนั้นล่องเรือกลับท่าเรือและขึ้นรถตู้ VIP ส่งถึงโรงแรม (ประมาณ 16:30 – 17:30 น.)',
              en: 'Lunch, scenic boat return to pier, and VIP van transfer back to your hotel (approx. 16:30 – 17:30)',
            },
          },
        ],
      },
    ],
  },
  {
    id: '3d2n',
    badge: {
      th: 'ครบจบทั้งป่าเขาสก + เขื่อนเชี่ยวหลาน',
      en: 'Complete Jungle & Lake Experience',
    },
    duration: {
      th: '3 วัน 2 คืน (3D2N)',
      en: '3 Days 2 Nights (3D2N)',
    },
    title: {
      th: '3 วัน 2 คืน เขาสก + เขื่อนเชี่ยวหลาน เอ็กซ์คลูซีฟ',
      en: 'Ultimate Khao Sok & Cheow Lan Expedition (3D2N)',
    },
    subtitle: {
      th: 'นอนรีสอร์ตกลางป่า 1 คืน + แพกลางน้ำ 1 คืน • ล่องแพไม้ไผ่ • ไนท์ซาฟารี • ครบ 6 มื้อ',
      en: '1 Night Jungle Resort + 1 Night Floating Raft • Bamboo Rafting • Night Safari • 6 Meals',
    },
    description: {
      th: 'โปรแกรมเจาะลึกครบทั้ง 2 บรรยากาศของอุทยานแห่งชาติเขาสก: คืนแรกพักรีสอร์ตบูติกกลางหุบเขา ล่องแพไม้ไผ่ ชงกาแฟกระบอกไม้ไผ่ และเดินป่าไนท์ซาฟารี คืนที่สองนอนแพหรูกลางเขื่อนเชี่ยวหลาน สัมผัสธรรมชาติเต็มอิ่มแบบไม่เร่งรีบ',
      en: 'Discover both iconic sides of Khao Sok National Park at a relaxed pace. Spend Night 1 in a boutique rainforest resort with bamboo rafting & night safari, and Night 2 floating on emerald Cheow Lan Lake.',
    },
    image: '/images/jungle-adventure-3d2n.jpg',
    hasOvernight: true,
    pricing: {
      joinAdult: 8900,
      joinChild: 6800,
      privateBaseTwo: 23900,
      privateExtraAdult: 5800,
      privateExtraChild: 4200,
      acRaftUpgradePerPerson: 1500,
    },
    highlights: [
      {
        th: 'ครบ 2 ที่พัก: บูติกรีสอร์ตกลางป่าเขาสก 1 คืน + แพกลางน้ำเชี่ยวหลาน 1 คืน',
        en: '2 Distinct Stays: 1 Night Boutique Jungle Resort + 1 Night Floating Raft House',
      },
      {
        th: 'ล่องแพไม้ไผ่ลำน้ำคลองศก ชิมกาแฟกระบอกไม้ไผ่ (หรือเลือกกิจกรรมปางช้างเชิงอนุรักษ์)',
        en: 'Sok River bamboo rafting with jungle bamboo coffee (or optional Ethical Elephant Experience)',
      },
      {
        th: 'ไนท์ซาฟารีเดินป่ากลางคืน ส่องสัตว์หากินกลางคืนกับไกด์ผู้เชี่ยวชาญ',
        en: 'Guided Khao Sok Night Safari to discover nocturnal rainforest wildlife',
      },
      {
        th: 'เต็มอิ่มทริปเขื่อนเชี่ยวหลาน กุ้ยหลินเมืองไทย ถ้ำปะการัง ซาฟารีหมอกเช้า และอาหารครบ 6 มื้อ',
        en: 'Full Cheow Lan Lake cruise, Coral Cave, Morning Mist Safari & 6 Thai meals included',
      },
    ],
    included: [
      {
        th: 'รถตู้ VIP รับส่งตลอดทริปจากพังงา / เขาหลัก / ภูเก็ต',
        en: 'All VIP minivan transfers from Phang Nga / Khao Lak / Phuket & between venues',
      },
      {
        th: 'ที่พัก 2 คืน (บูติกรีสอร์ตเขาสก 1 คืน + แพกลางน้ำเชี่ยวหลาน 1 คืน)',
        en: '2 nights accommodation (1N Khao Sok Jungle Resort + 1N Cheow Lan Raft House)',
      },
      {
        th: 'กิจกรรมล่องแพไม้ไผ่ + ไนท์ซาฟารี + เรือหางยาวเชี่ยวหลาน + ถ้ำปะการัง + ซาฟารีเช้า',
        en: 'Bamboo rafting, Night Safari, Cheow Lan longtail boat, Coral Cave & Morning Mist Safari',
      },
      {
        th: 'อาหาร 6 มื้อ + น้ำดื่ม + ไกด์ท้องถิ่น + ประกันอุบัติเหตุการเดินทาง',
        en: '6 meals included + drinking water + local guide + travel insurance',
      },
    ],
    excluded: [
      {
        th: 'ค่าธรรมเนียมอุทยานแห่งชาติ (จ่ายตามจริงหน้างาน)',
        en: 'National Park admission fees (paid directly at park gate)',
      },
      {
        th: 'กิจกรรมเสริมปางช้างเชิงอนุรักษ์ และค่าอัปเกรดแพแอร์ (เลือกเพิ่มได้)',
        en: 'Optional Ethical Elephant Sanctuary add-on & Luxury AC Raft House upgrade',
      },
    ],
    itinerary: [
      {
        dayLabel: { th: 'วันที่ 1', en: 'Day 1' },
        title: { th: 'จุดชมวิวเขาสก • ล่องแพไม้ไผ่ • ไนท์ซาฟารี', en: 'Khao Sok Viewpoint • Bamboo Rafting • Night Safari' },
        items: [
          {
            time: '07:30 – 08:30',
            activity: {
              th: 'รถตู้ VIP รับจากโรงแรม แวะชมวิวพาโนรามาที่จุดชมวิวเขาสก และวัดถ้ำพันธุรัตน์',
              en: 'VIP minivan pickup, scenic stop at Khao Sok Viewpoint & Monkey Cave Temple',
            },
          },
          {
            time: '11:30',
            activity: {
              th: 'เช็กอินรีสอร์ตกลางหุบเขา รับประทานอาหารกลางวันท่ามกลางธรรมชาติ',
              en: 'Check in at Khao Sok Jungle Resort and enjoy a freshly cooked Thai lunch',
            },
          },
          {
            time: '14:00',
            activity: {
              th: 'ล่องแพไม้ไผ่ลำน้ำคลองศก ชมผาหินปูนและพักชงกาแฟร้อนในกระบอกไม้ไผ่ริมน้ำ',
              en: 'Relaxing bamboo rafting down the Sok River with freshly brewed bamboo-cup coffee',
            },
          },
          {
            time: '19:30',
            activity: {
              th: 'อาหารค่ำ และออกเดินป่าไนท์ซาฟารีส่องสัตว์กลางคืนกับไกด์ผู้เชี่ยวชาญ',
              en: 'Dinner at the resort followed by a guided nocturnal Night Safari walk',
            },
          },
        ],
      },
      {
        dayLabel: { th: 'วันที่ 2', en: 'Day 2' },
        title: { th: 'เขื่อนเชี่ยวหลาน • กุ้ยหลินเมืองไทย • ถ้ำปะการัง', en: 'Cheow Lan Lake • Guilin Rock • Coral Cave' },
        items: [
          {
            time: '08:00',
            activity: {
              th: 'รับประทานอาหารเช้า เช็กเอาต์และเดินทางสู่ท่าเรือเขื่อนรัชชประภา',
              en: 'Breakfast at resort, check out and transfer to Ratchaprapha Dam Pier',
            },
          },
          {
            time: '10:30',
            activity: {
              th: 'ลงเรือหางยาวชมเขาสามเกลอ เข้าเช็กอินแพกลางน้ำ รับประทานอาหารกลางวัน',
              en: 'Longtail boat to Three Brothers (Guilin of Thailand), raft house check-in & lunch',
            },
          },
          {
            time: '14:30',
            activity: {
              th: 'เดินป่าและสำรวจถ้ำปะการัง จากนั้นล่องเรือซาฟารีชมสัตว์ป่ายามเย็น และรับประทานอาหารค่ำริมน้ำ',
              en: 'Rainforest trek & Coral Cave adventure, sunset wildlife cruise & lakefront dinner',
            },
          },
        ],
      },
      {
        dayLabel: { th: 'วันที่ 3', en: 'Day 3' },
        title: { th: 'ซาฟารีทะเลหมอกยามเช้า • พายคายัค • เดินทางกลับ', en: 'Morning Mist Safari • Kayaking • Return' },
        items: [
          {
            time: '06:30',
            activity: {
              th: 'ล่องเรือซาฟารีชมทะเลหมอกยามเช้า สัมผัสความเงียบสงบของขุนเขาและสายน้ำ',
              en: 'Sunrise mist boat safari to experience Cheow Lan Lake at its most serene',
            },
          },
          {
            time: '08:30',
            activity: {
              th: 'อาหารเช้า พักผ่อนพายคายัคเล่นน้ำหน้าแพ เช็กเอาต์และรับประทานอาหารกลางวัน',
              en: 'Breakfast, final swim & kayaking session, check out and farewell lunch',
            },
          },
          {
            time: '13:30',
            activity: {
              th: 'ล่องเรือกลับท่าเรือ ขึ้นรถตู้ VIP ส่งท่านกลับโรงแรมในพังงา / ภูเก็ต หรือสนามบินภูเก็ตโดยสวัสดิภาพ',
              en: 'Boat transfer back to pier and VIP minivan drop-off at your hotel or Phuket Airport',
            },
          },
        ],
      },
    ],
  },
];

export const FAQS: { question: BilingualText; answer: BilingualText }[] = [
  {
    question: {
      th: 'รับส่งจากโรงแรมในภูเก็ต นาใต้ หรือเขาหลัก อย่างไร?',
      en: 'How does hotel pickup work from Phuket, Natai Beach, and Khao Lak?',
    },
    answer: {
      th: 'เรามีรถตู้ VIP ปรับอากาศพร้อมคนขับมืออาชีพของบริษัทเอง รับส่งตรงถึงหน้าล็อบบี้โรงแรมในนาใต้ โคกกลอย เขาหลัก สนามบินภูเก็ต และทุกหาดหลักในภูเก็ต โดยโซนนาใต้–โคกกลอย–เขาหลักรับส่งฟรี!',
      en: 'We operate our own modern air-conditioned VIP minivans with experienced local drivers, providing door-to-door lobby pickup across Natai Beach, Khok Kloi, Khao Lak (FREE pickup!), Phuket Airport, and all major Phuket beaches.',
    },
  },
  {
    question: {
      th: 'ทัวร์แบบจอยทัวร์ (Join Tour) กับส่วนตัว (Private Tour) ต่างกันอย่างไร?',
      en: 'What is the difference between Join-in Tour and Private VIP Tour?',
    },
    answer: {
      th: 'แบบ Join Tour เหมาะสำหรับผู้เดินทาง 1–3 ท่านที่ต้องการความคุ้มค่า เดินทางร่วมกับกลุ่มเล็ก ส่วนแบบ Private Tour เหมาะสำหรับครอบครัวหรือกลุ่มเพื่อน 4 ท่านขึ้นไป ได้รถตู้และเรือหางยาวส่วนตัว ปรับเวลาออกเดินทางและแวะถ่ายรูปได้ตามใจครับ',
      en: 'Join-in Tours are budget-friendly small-group trips ideal for solo travelers or couples. Private VIP Tours give your group a dedicated minivan, private longtail boat, flexible timing, and personalized stops—often great value for families or groups of 4+.',
    },
  },
  {
    question: {
      th: 'ต้องจ่ายเงินเต็มจำนวนตอนจองเลยไหม?',
      en: 'Do I need to pay the full amount when booking?',
    },
    answer: {
      th: 'ยังไม่ต้องชำระเงินผ่านหน้าเว็บครับ เมื่อกดส่งคำขอจองผ่าน WhatsApp หรือ LINE ทีมงานจะเช็กคิวรถตู้และห้องแพว่างให้ทันที จากนั้นค่อยยืนยันด้วยมัดจำ (หรือชำระส่วนที่เหลือวันเดินทาง) สบายใจและปลอดภัย 100%',
      en: 'No online prepayment is required on the website. Once you send your booking request via WhatsApp or LINE, our team instantly confirms raft house & van availability and guides you through a simple deposit confirmation.',
    },
  },
  {
    question: {
      th: 'ควรเตรียมอะไรไปเที่ยวเขาสกและเขื่อนเชี่ยวหลานบ้าง?',
      en: 'What should I pack for Khao Sok & Cheow Lan Lake?',
    },
    answer: {
      th: 'แนะนำชุดว่ายน้ำ ผ้าเช็ดตัว รองเท้าแตะหรือรองเท้าลุยน้ำ/ผ้าใบใส่สบาย เสื้อผ้าแห้งไว ถุงกันน้ำสำหรับมือถือ ครีมกันแดด ยากันยุง และเงินสดเล็กน้อยสำหรับค่าธรรมเนียมอุทยานแห่งชาติครับ',
      en: 'We recommend swimwear, a quick-dry towel, comfortable sandals or walking shoes, a waterproof phone pouch, sunscreen, insect repellent, light breathable clothes, and cash for the National Park admission fee.',
    },
  },
  {
    question: {
      th: 'เที่ยวเขื่อนเชี่ยวหลานช่วงเดือนไหนสวยที่สุด?',
      en: 'When is the best time of year to visit Khao Sok & Cheow Lan Lake?',
    },
    answer: {
      th: 'เที่ยวได้สวยตลอดทั้งปีครับ ช่วง พ.ย.–เม.ย. ฟ้าใสแดดสวยน้ำเขียวมรกตชัดเจน ส่วนช่วง พ.ค.–ต.ค. (Green Season) ป่าเขียวชอุ่ม อากาศเย็นสบาย และมีทะเลหมอกยามเช้าปกคลุมยอดเขาหินปูนสวยโรแมนติกมาก',
      en: 'Khao Sok is stunning year-round! November to April offers bright sunny skies and crystal-clear emerald water, while May to October (Green Season) brings lush rainforests, dramatic morning mist, and fewer crowds.',
    },
  },
];

export const TESTIMONIALS: {
  name: string;
  origin: BilingualText;
  tour: BilingualText;
  quote: BilingualText;
  rating: number;
}[] = [
  {
    name: 'Sarah & Marcus W.',
    origin: { th: 'จากเยอรมนี • พักที่หาดนาใต้', en: 'Germany • Stayed at Natai Beach' },
    tour: { th: '2 วัน 1 คืน Private Tour', en: '2D1N Private Raft House' },
    quote: {
      th: 'บริการประทับใจมาก รถตู้มารับตรงเวลาที่วิลล่าน่าใต้ คนขับสุภาพและขับนิ่มมาก แพกลางน้ำวิวสวยเหมือนฝัน ตื่นเช้ามาเจอหมอกกับนกเงือกบินผ่าน เป็นไฮไลต์ของทริปไทยเลยค่ะ',
      en: 'Seamless pickup right from our Natai Beach villa! Our driver was punctual and super safe, and waking up to misty emerald water and hornbills on Cheow Lan Lake was the absolute highlight of our Thailand holiday.',
    },
    rating: 5,
  },
  {
    name: 'คุณธนพล และครอบครัว',
    origin: { th: 'จากกรุงเทพฯ • รับจากสนามบินภูเก็ต', en: 'Bangkok • Pickup from Phuket Airport' },
    tour: { th: 'เดย์ทริป เหมาส่วนตัว 6 ท่าน', en: 'Private Day Trip (6 Guests)' },
    quote: {
      th: 'ลงเครื่องภูเก็ตแล้วให้ทีมงานนาใต้ ปิหลาย มารับไปเชี่ยวหลานเลย รถใหม่สะอาด แอร์เย็นฉ่ำ ไกด์ดูแลผู้ใหญ่และเด็กดีมาก อาหารบนแพอร่อยทุกอย่าง แนะนำเลยครับ',
      en: 'They picked our family up right from Phuket Airport in a spotless VIP van. The guide took wonderful care of both kids and grandparents, and the Southern Thai lunch on the lake was delicious.',
    },
    rating: 5,
  },
  {
    name: 'Emily & James T.',
    origin: { th: 'จากสหราชอาณาจักร • พักที่ภูเก็ต', en: 'UK • Stayed in Phuket' },
    tour: { th: '3 วัน 2 คืน เขาสก + เชี่ยวหลาน', en: '3D2N Jungle & Lake Expedition' },
    quote: {
      th: 'คุ้มค่ามากที่เลือกแบบ 3 วัน 2 คืน ได้ทั้งล่องแพไม้ไผ่ชงกาแฟในป่า ไนท์ซาฟารี แล้วค่อยไปนอนแพเขื่อนเชี่ยวหลาน ทีมงานสื่อสารผ่าน WhatsApp รวดเร็ว ชัดเจน ไม่มีบวกเพิ่มจุกจิก',
      en: 'So glad we did the 3D2N combo! Bamboo rafting with jungle coffee, the night safari, and sleeping on the lake were magical. Super fast WhatsApp communication and transparent local pricing.',
    },
    rating: 5,
  },
];
