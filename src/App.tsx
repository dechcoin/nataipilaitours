import { useEffect, useState } from 'react';
import { Language, PickupZoneId, TourId, TourPackage } from './types';
import { BookingDraft } from './utils/pricing';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PackagesSection } from './components/PackagesSection';
import { PickupSection } from './components/PickupSection';
import { BookingSection } from './components/BookingSection';
import { TrustAndFaq } from './components/TrustAndFaq';
import { Footer } from './components/Footer';
import { TourDetailModal } from './components/TourDetailModal';

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [detailTour, setDetailTour] = useState<TourPackage | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const [bookingDraft, setBookingDraft] = useState<BookingDraft>({
    tourId: '2d1n',
    mode: 'join',
    date: '',
    adults: 2,
    children: 0,
    pickupZoneId: 'natai',
    hotelName: '',
    guestName: '',
    acRaftUpgrade: false,
    specialRequest: '',
  });

  const handlePatchDraft = (patch: Partial<BookingDraft>) => {
    setBookingDraft((prev) => ({ ...prev, ...patch }));
  };

  const handleQuickPlan = (tourId: TourId, pickupZoneId: PickupZoneId, adults: number) => {
    setBookingDraft((prev) => ({
      ...prev,
      tourId,
      pickupZoneId,
      adults,
      acRaftUpgrade: tourId === 'day-trip' ? false : prev.acRaftUpgrade,
    }));
  };

  const handleBookTour = (tourId: TourId) => {
    setBookingDraft((prev) => ({
      ...prev,
      tourId,
      acRaftUpgrade: tourId === 'day-trip' ? false : prev.acRaftUpgrade,
    }));
    const el = document.getElementById('booking');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6FAFD] text-[#0F172A]">
      <Navbar lang={lang} onToggleLang={setLang} />

      <main className="flex-1">
        <HeroSection lang={lang} onQuickPlan={handleQuickPlan} />

        <PackagesSection
          lang={lang}
          onSelectDetail={setDetailTour}
          onBookTour={handleBookTour}
        />

        <PickupSection lang={lang} />

        <BookingSection
          lang={lang}
          draft={bookingDraft}
          onChangeDraft={handlePatchDraft}
        />

        <TrustAndFaq lang={lang} />
      </main>

      <Footer lang={lang} />

      <TourDetailModal
        tour={detailTour}
        lang={lang}
        onClose={() => setDetailTour(null)}
        onBookTour={handleBookTour}
      />
    </div>
  );
}

export default App;
