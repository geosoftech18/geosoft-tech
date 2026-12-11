'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

import LeadFormPopup from '@/core/page/Solar-Project-Management/LeadFormPopup';
import WhatsAppPopup from '@/core/page/Solar-Project-Management/WhatsAppPopup';

/** WhatsApp popup delay after page load */
const WHATSAPP_DELAY_MS = 7_000;
/** Lead / contact form popup delay after page load */
const LEAD_DELAY_MS = 60_000;

export default function SiteEngagementPopups() {
  const pathname = usePathname();
  const [leadOpen, setLeadOpen] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [whatsappPending, setWhatsappPending] = useState(false);
  const isAdmin = Boolean(pathname?.startsWith('/admin'));

  useEffect(() => {
    if (isAdmin) return;

    setLeadOpen(false);
    setWhatsappOpen(false);
    setWhatsappPending(false);

    const whatsappTimer = window.setTimeout(() => {
      setWhatsappPending(true);
    }, WHATSAPP_DELAY_MS);

    const leadTimer = window.setTimeout(() => {
      setWhatsappOpen(false);
      setLeadOpen(true);
    }, LEAD_DELAY_MS);

    return () => {
      window.clearTimeout(whatsappTimer);
      window.clearTimeout(leadTimer);
    };
  }, [isAdmin, pathname]);

  useEffect(() => {
    if (!whatsappPending || leadOpen || whatsappOpen) return;
    setWhatsappOpen(true);
    setWhatsappPending(false);
  }, [whatsappPending, leadOpen, whatsappOpen]);

  if (isAdmin) return null;

  return (
    <>
      <LeadFormPopup open={leadOpen} onClose={() => setLeadOpen(false)} />
      <WhatsAppPopup open={whatsappOpen} onClose={() => setWhatsappOpen(false)} />
    </>
  );
}
