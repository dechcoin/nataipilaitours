export type Language = 'th' | 'en';

export type TourId = 'day-trip' | '2d1n' | '3d2n';

export type TourMode = 'join' | 'private';

export type PickupZoneId = 'natai' | 'khaolak' | 'phuket_north' | 'phuket_south';

export interface BilingualText {
  th: string;
  en: string;
}

export interface ItineraryDay {
  dayLabel: BilingualText;
  title: BilingualText;
  items: {
    time: string;
    activity: BilingualText;
  }[];
}

export interface TourPackage {
  id: TourId;
  badge: BilingualText;
  duration: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  image: string;
  popular?: boolean;
  hasOvernight: boolean;
  pricing: {
    joinAdult: number;
    joinChild: number;
    privateBaseTwo: number;
    privateExtraAdult: number;
    privateExtraChild: number;
    acRaftUpgradePerPerson?: number;
  };
  highlights: BilingualText[];
  included: BilingualText[];
  excluded: BilingualText[];
  itinerary: ItineraryDay[];
}

export interface PickupZone {
  id: PickupZoneId;
  name: BilingualText;
  areas: BilingualText;
  pickupWindow: string;
  driveTime: BilingualText;
  joinSurchargePerPerson: number;
  privateSurchargePerVan: number;
  isFree?: boolean;
}
