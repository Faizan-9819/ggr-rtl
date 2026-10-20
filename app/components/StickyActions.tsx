"use client";

import { useState, useEffect } from "react";
import BookingForm from "./BookingForm";
import LeadForm from "./LeadForm";
import PartnerForm from "./PartnerForm";
import { useLanguage } from "../i18n/LanguageProvider";

export default function StickyActions() {
  const { t } = useLanguage();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isLeadOpen, setIsLeadOpen] = useState(false);
  const [isPartnerOpen, setIsPartnerOpen] = useState(false);

  const openBooking = () => {
    setIsLeadOpen(false);
    setIsPartnerOpen(false);
    setIsBookingOpen(true);
  };

  const openLead = () => {
    setIsBookingOpen(false);
    setIsPartnerOpen(false);
    setIsLeadOpen(true);
  };

  const openPartner = () => {
    setIsBookingOpen(false);
    setIsLeadOpen(false);
    setIsPartnerOpen(true);
  };

  // Listen for custom events to trigger modals from other components
  useEffect(() => {
    const handleOpenLead = () => openLead();
    const handleOpenBooking = () => openBooking();
    const handleOpenPartner = () => openPartner();

    window.addEventListener("open-lead-form", handleOpenLead);
    window.addEventListener("open-booking-form", handleOpenBooking);
    window.addEventListener("open-partner-form", handleOpenPartner);

    return () => {
      window.removeEventListener("open-lead-form", handleOpenLead);
      window.removeEventListener("open-booking-form", handleOpenBooking);
      window.removeEventListener("open-partner-form", handleOpenPartner);
    };
  }, []);

  /* The bars sit above the form modals (z-1000 against their 101), so while a
     form is open they would cover its bottom edge — on a short phone, the
     form's own Back / Continue buttons. They also only open forms, so they
     step aside until it closes. */
  const anyFormOpen = isBookingOpen || isLeadOpen || isPartnerOpen;

  return (
    <>
      {/* Desktop Sticky Buttons — in the home2 palette rather than the old
          magenta gradient: "Book an Appointment" violet #5b2dce on white,
          "Start Now" deep #0a0516 with lime #e4fa65 text. Colours hold on
          hover; the only hover is the slight grow. */}
      {!anyFormOpen && (
      <div className="gr-sticky-actions hidden lg:flex flex-col gap-6 fixed right-0 top-1/2 -translate-y-1/2 z-[1000]">
        <button
          onClick={openBooking}
          className="cursor-pointer rounded-r-[10px] bg-[#5b2dce] px-[12px] py-[10px] font-sans text-[15px] font-semibold tracking-wide text-white shadow-lg transition-all -rotate-180 [writing-mode:vertical-rl] hover:scale-105"
        >
          {t({ en: "Book an Appointment", nl: "Maak een afspraak" })}
        </button>
        <button
          onClick={openLead}
          className="cursor-pointer rounded-r-[10px] bg-[#0a0516] px-[12px] py-[10px] font-sans text-[15px] font-semibold tracking-wide text-[#e4fa65] shadow-lg transition-all -rotate-180 [writing-mode:vertical-rl] hover:scale-105"
        >
          {t({ en: "Start Now", nl: "Start nu" })}
        </button>
      </div>
      )}

      {/* Mobile Bottom Bar — same pairing as the desktop tabs. */}
      {!anyFormOpen && (
      <div className="gr-sticky-actions lg:hidden fixed bottom-0 left-0 right-0 z-[1000] flex bg-white/80 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <button
          onClick={openBooking}
          className="flex h-[52px] flex-1 items-center justify-center bg-[#5b2dce] font-sans text-[15px] font-semibold text-white"
        >
          {t({ en: "Book an Appointment", nl: "Maak een afspraak" })}
        </button>
        <button
          onClick={openLead}
          className="flex h-[52px] flex-1 items-center justify-center bg-[#0a0516] font-sans text-[15px] font-semibold text-[#e4fa65]"
        >
          {t({ en: "Start Now", nl: "Start nu" })}
        </button>
      </div>
      )}

      <BookingForm
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
      <LeadForm isOpen={isLeadOpen} onClose={() => setIsLeadOpen(false)} />
      <PartnerForm
        isOpen={isPartnerOpen}
        onClose={() => setIsPartnerOpen(false)}
      />
    </>
  );
}
