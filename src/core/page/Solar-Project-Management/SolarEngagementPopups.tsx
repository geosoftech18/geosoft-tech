'use client';

import { useEffect, useState } from 'react';

import LeadFormPopup from '@/core/page/Solar-Project-Management/LeadFormPopup';
import WhatsAppPopup from '@/core/page/Solar-Project-Management/WhatsAppPopup';

/** Lead / contact form popup */
const LEAD_DELAY_MS = 60_000;
/** WhatsApp popup — independent timer so it always fires */
const WHATSAPP_DELAY_MS = 7_000;

export default function SolarEngagementPopups() {
  const [leadOpen, setLeadOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [whatsappPending, setWhatsappPending] = useState(false);

  useEffect(() => {
    const leadTimer = window.setTimeout(() => {
      setWhatsappOpen(false);
      setLeadOpen(true);
    }, LEAD_DELAY_MS);

    const whatsappTimer = window.setTimeout(() => {
      setWhatsappPending(true);
    }, WHATSAPP_DELAY_MS);

    return () => {
      window.clearTimeout(leadTimer);
      window.clearTimeout(whatsappTimer);
    };
  }, []);

  // Open WhatsApp once its timer fires and the lead form is not covering it
  useEffect(() => {
    if (!whatsappPending || leadOpen || whatsappOpen) return;
    setWhatsappOpen(true);
    setWhatsappPending(false);
  }, [whatsappPending, leadOpen, whatsappOpen]);

  const closeLead = () => {
    setLeadOpen(false);
  };

  return (
    <>
      <LeadFormPopup open={leadOpen} onClose={closeLead} />
      <WhatsAppPopup open={whatsappOpen} onClose={() => setWhatsappOpen(false)} />
    </>
  );
}
