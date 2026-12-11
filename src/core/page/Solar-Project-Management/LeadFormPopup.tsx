'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { CheckCircle2, ChevronDown, Loader2, Mail, User, X } from 'lucide-react';
import { countries } from '@/core/page/Services/webdevelopment/nagpur/countries-data';
import {
  getEngagementContext,
  type EngagementTheme,
} from '@/core/components/engagement/page-engagement';

type LeadFormPopupProps = {
  open: boolean;
  onClose: () => void;
};

type FormState = {
  name: string;
  email: string;
  phone: string;
};

const empty: FormState = {
  name: '',
  email: '',
  phone: '',
};

function InternationalPhoneInput({
  value,
  onChange,
  disabled,
  theme,
}: {
  value: string;
  onChange: (fullPhone: string) => void;
  disabled?: boolean;
  theme: EngagementTheme;
}) {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.solar-phone-input')) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDropdownOpen]);

  useEffect(() => {
    if (!value) {
      setPhoneNumber('');
    }
  }, [value]);

  const emitPhone = (digits: string, country = selectedCountry) => {
    onChange(digits ? `${country.dialCode}${digits}` : '');
  };

  const handlePhoneChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '');

    if (digits.length > 0) {
      const detectedCountry = countries.find((country) => {
        const dialCode = country.dialCode.replace('+', '');
        return digits.startsWith(dialCode) && dialCode.length > 1;
      });

      if (detectedCountry && detectedCountry.code !== selectedCountry.code) {
        const dialCode = detectedCountry.dialCode.replace('+', '');
        const phoneWithoutDialCode = digits.replace(dialCode, '');
        setSelectedCountry(detectedCountry);
        setPhoneNumber(phoneWithoutDialCode);
        emitPhone(phoneWithoutDialCode, detectedCountry);
        return;
      }
    }

    setPhoneNumber(digits);
    emitPhone(digits);
  };

  const formatPhoneNumber = (number: string) => {
    if (selectedCountry.code === 'IN' && number.length === 10) {
      return `${number.slice(0, 5)} ${number.slice(5)}`;
    }
    if (selectedCountry.code === 'US' && number.length === 10) {
      return `(${number.slice(0, 3)}) ${number.slice(3, 6)}-${number.slice(6)}`;
    }
    return number;
  };

  return (
    <div className="solar-phone-input relative">
      <div className="flex">
        <div className="relative">
          <button
            type="button"
            disabled={disabled}
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="inline-flex h-12 items-center gap-2 rounded-l-xl border border-r-0 border-white/10 bg-white/5 !px-3 !py-0 !text-white hover:bg-white/10 disabled:opacity-60"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedCountry.flag}
              alt=""
              className="h-4 w-5 rounded-sm object-cover"
            />
            <span className="text-sm font-medium text-white">{selectedCountry.dialCode}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-white/70 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isDropdownOpen && (
            <div
              className="absolute left-0 top-full z-50 mt-1 max-h-64 w-72 overflow-y-auto rounded-xl border border-white/10 shadow-2xl"
              style={{ backgroundColor: theme.dropdownBg }}
            >
              <div className="p-2">
                <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wide text-white">
                  Select country
                </p>
                {countries.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => {
                      setSelectedCountry(country);
                      setIsDropdownOpen(false);
                      emitPhone(phoneNumber, country);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg !bg-transparent !px-3 !py-2.5 !text-white text-left hover:!bg-white/5 ${
                      selectedCountry.code === country.code ? '!bg-white/5' : ''
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={country.flag}
                      alt=""
                      className="h-4 w-5 rounded-sm object-cover"
                    />
                    <span className="min-w-0 flex-1 truncate text-sm text-white">
                      {country.name}
                    </span>
                    <span className="text-xs text-white/70">{country.dialCode}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <input
          type="tel"
          inputMode="numeric"
          disabled={disabled}
          value={formatPhoneNumber(phoneNumber)}
          onChange={(e) => handlePhoneChange(e.target.value)}
          placeholder="Phone number"
            className="h-12 w-full flex-1 rounded-r-xl border border-white/10 bg-white/5 px-4 text-sm !text-white outline-none placeholder:!text-white/50 disabled:opacity-60"
          style={{ caretColor: '#fff' }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = theme.focusBorder;
            e.currentTarget.style.boxShadow = `0 0 0 1px ${theme.focusRing}`;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = '';
            e.currentTarget.style.boxShadow = '';
          }}
          required
        />
      </div>
    </div>
  );
}

export default function LeadFormPopup({ open, onClose }: LeadFormPopupProps) {
  const pathname = usePathname();
  const [currentPath, setCurrentPath] = useState(pathname || '');
  const context = getEngagementContext(currentPath || pathname);
  const theme = context.theme;

  useEffect(() => {
    const syncPath = () => setCurrentPath(window.location.pathname);
    syncPath();
    window.addEventListener('popstate', syncPath);
    return () => window.removeEventListener('popstate', syncPath);
  }, [pathname, open]);
  const [form, setForm] = useState<FormState>(empty);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (open) return;
    const timer = window.setTimeout(() => {
      setForm(empty);
      setSuccess(false);
      setError(null);
      setLoading(false);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/solar-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          serviceName: context.serviceName,
          pageUrl: typeof window !== 'undefined' ? window.location.href : '',
          pagePath: pathname || (typeof window !== 'undefined' ? window.location.pathname : ''),
          pageTitle: typeof document !== 'undefined' ? document.title : '',
          pageSource:
            typeof window !== 'undefined'
              ? `${window.location.pathname}${window.location.search}`
              : pathname || '',
          referrer: typeof document !== 'undefined' ? document.referrer : '',
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to submit your details.');
      }

      setSuccess(true);
      window.setTimeout(() => onClose(), 2200);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit your details.');
    } finally {
      setLoading(false);
    }
  };

  if (!mounted || !open) return null;

  const inputClassName =
    'h-12 w-full rounded-xl border border-white/10 bg-white/5 pl-10 pr-4 text-sm !text-white outline-none placeholder:!text-white/50 disabled:opacity-60';

  return createPortal(
    <div className="fixed inset-0 z-[10050] flex items-end justify-center p-4 sm:items-center sm:p-6">
      <style>{`
        .site-lead-popup {
          background-color: ${theme.bodyBg} !important;
        }
        .site-lead-popup-header {
          background-color: ${theme.headerFrom} !important;
          background-image: linear-gradient(135deg, ${theme.headerFrom}, ${theme.headerVia}, ${theme.headerTo}) !important;
        }
        .site-lead-popup-submit {
          background-color: ${theme.buttonFrom} !important;
          background-image: linear-gradient(90deg, ${theme.buttonFrom}, ${theme.buttonTo}) !important;
          color: #fff !important;
        }
      `}</style>
      <button
        type="button"
        aria-label="Close lead form backdrop"
        className="absolute inset-0 !bg-black/55 !p-0"
        onClick={() => {
          if (!loading) onClose();
        }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="solar-lead-popup-title"
        className="site-lead-popup relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/50"
        style={{ backgroundColor: theme.bodyBg }}
      >
        <div
          className="site-lead-popup-header relative overflow-hidden px-6 pb-8 pt-6"
          style={{
            backgroundColor: theme.headerFrom,
            backgroundImage: `linear-gradient(135deg, ${theme.headerFrom}, ${theme.headerVia}, ${theme.headerTo})`,
          }}
        >
          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10" />
          <div className="absolute -bottom-10 left-8 h-24 w-24 rounded-full bg-white/10" />

          <div className="relative flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-white/80">
                {context.formEyebrow}
              </p>
              <h3 id="solar-lead-popup-title" className="mt-1 text-xl font-bold text-white">
                {context.formTitle}
              </h3>
              <p className="mt-2 max-w-xs text-sm text-white/90">{context.formDescription}</p>
            </div>

            <button
              type="button"
              aria-label="Close popup"
              disabled={loading}
              onClick={onClose}
              className="inline-flex !h-9 !w-9 !min-w-9 !items-center !justify-center !rounded-full !border !border-white/25 !bg-white/10 !p-0 !text-white hover:!bg-white/20 disabled:opacity-50 [&>svg]:!h-4 [&>svg]:!w-4 [&>svg]:!text-white"
            >
              <X aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="px-6 py-6">
          {success ? (
            <div className="flex flex-col items-center py-8 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/15">
                <CheckCircle2 className="h-7 w-7 text-green-400" />
              </div>
              <h4 className="text-lg font-bold text-white">Details received</h4>
              <p className="mt-2 text-sm text-white/70">
                A confirmation email is on its way. Our team will contact you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="solar-lead-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide !text-white"
                >
                  Name
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
                  <input
                    id="solar-lead-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    disabled={loading}
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    className={inputClassName}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = theme.focusBorder;
                      e.currentTarget.style.boxShadow = `0 0 0 1px ${theme.focusRing}`;
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = '';
                      e.currentTarget.style.boxShadow = '';
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="solar-lead-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide !text-white"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
                  <input
                    id="solar-lead-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={loading}
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@company.com"
                    className={inputClassName}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = theme.focusBorder;
                      e.currentTarget.style.boxShadow = `0 0 0 1px ${theme.focusRing}`;
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = '';
                      e.currentTarget.style.boxShadow = '';
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide !text-white">
                  Phone number
                </label>
                <InternationalPhoneInput
                  value={form.phone}
                  disabled={loading}
                  theme={theme}
                  onChange={(phone) => setForm((prev) => ({ ...prev, phone }))}
                />
              </div>

              {error && (
                <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || !form.name.trim() || !form.email.trim() || !form.phone.trim()}
                className="site-lead-popup-submit inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold !text-white shadow-lg transition disabled:cursor-not-allowed disabled:opacity-60"
                style={{
                  backgroundColor: theme.buttonFrom,
                  backgroundImage: `linear-gradient(90deg, ${theme.buttonFrom}, ${theme.buttonTo})`,
                }}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Submit & Get Details'
                )}
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={onClose}
                className="w-full !bg-transparent !px-0 !py-1 text-center text-xs font-medium !text-white/70 hover:!text-white disabled:opacity-50"
              >
                Maybe later
              </button>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
