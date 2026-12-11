'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { getEngagementContext } from '@/core/components/engagement/page-engagement';

const WHATSAPP_NUMBER = '917776085112';

type WhatsAppPopupProps = {
  open: boolean;
  onClose: () => void;
};

export default function WhatsAppPopup({ open, onClose }: WhatsAppPopupProps) {
  const pathname = usePathname();
  const [currentPath, setCurrentPath] = useState(pathname || '');
  const context = getEngagementContext(
    (typeof window !== 'undefined' ? window.location.pathname : '') || currentPath || pathname
  );

  useEffect(() => {
    setCurrentPath(window.location.pathname);
  }, [pathname, open]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !open) return null;

  const message = context.whatsappMessage;
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return createPortal(
    <div className="fixed inset-0 z-[10050] flex items-end justify-center p-4 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close WhatsApp popup backdrop"
        className="absolute inset-0 !bg-black/50 !p-0"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-whatsapp-popup-title"
        className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50"
        style={{ backgroundColor: context.theme.bodyBg }}
      >
        <div className="relative overflow-hidden bg-gradient-to-br from-[#25D366] via-[#1ebe57] to-[#128C7E] px-6 pb-8 pt-6">
          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10" />
          <div className="absolute -bottom-10 left-8 h-24 w-24 rounded-full bg-white/10" />

          <div className="relative flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-lg shadow-black/20">
                <FaWhatsapp className="h-8 w-8 text-[#25D366]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-white/80">
                  Chat with us
                </p>
                <h3 id="site-whatsapp-popup-title" className="text-lg font-bold text-white">
                  Connect on WhatsApp
                </h3>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close popup"
              onClick={onClose}
              className="inline-flex !h-9 !w-9 !min-w-9 !items-center !justify-center !rounded-full !border !border-white/25 !bg-white/10 !p-0 !text-white hover:!bg-white/20 [&>svg]:!h-4 [&>svg]:!w-4 [&>svg]:!text-white"
            >
              <X aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="space-y-5 px-6 py-6">
          <p className="text-sm leading-relaxed text-white/80">{context.whatsappBlurb}</p>

          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition hover:bg-[#1ebe57]"
          >
            <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
            Chat on WhatsApp
          </a>

          <button
            type="button"
            onClick={onClose}
            className="w-full !bg-transparent !px-0 !py-1 text-center text-xs font-medium !text-white/70 hover:!text-white"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
