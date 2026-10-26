'use client';

import { useState } from 'react';

import { CheckCircle2, Loader2, Send, Calendar, Phone, Mail, Users, MessageSquare, Clock } from 'lucide-react';

/** UI-only demo host. Never included in the form payload or emails. */
const DEMO_HOST = {
  name: 'Priya Deshmukh',
  role: 'Solar Demo Specialist',
  image:
    'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=256&h=256&q=80',
};

type Meridiem = 'AM' | 'PM';

type FormState = {
  full_name: string;
  email: string;
  phone: string;
  demo_date: string;
  demo_hour: string;
  demo_minute: string;
  demo_period: Meridiem;
  message: string;
};

const empty: FormState = {
  full_name: '',
  email: '',
  phone: '',
  demo_date: '',
  demo_hour: '',
  demo_minute: '',
  demo_period: 'AM',
  message: '',
};

const hours = Array.from({ length: 12 }, (_, index) => String(index + 1));
const minutes = Array.from({ length: 60 }, (_, index) => String(index).padStart(2, '0'));

function to24HourTime(hour: string, minute: string, period: Meridiem) {
  let hours24 = Number(hour);
  if (period === 'AM') {
    hours24 = hours24 === 12 ? 0 : hours24;
  } else {
    hours24 = hours24 === 12 ? 12 : hours24 + 12;
  }
  return `${String(hours24).padStart(2, '0')}:${minute}`;
}

function todayIsoDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export default function DemoForm() {
  const [form, setForm] = useState<FormState>(empty);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const slotSelected = Boolean(form.demo_date && form.demo_hour && form.demo_minute);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/solar-demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          full_name: form.full_name,
          email: form.email,
          phone: form.phone,
          demo_date: form.demo_date,
          demo_time: to24HourTime(form.demo_hour, form.demo_minute, form.demo_period),
          message: form.message,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to book your demo.');
      }

      setSuccess(true);
      setForm(empty);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Unable to book your demo. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-green-500/15 border-2 border-green-500/30 flex items-center justify-center mb-6 animate-pulse-soft">
          <CheckCircle2 className="w-10 h-10 text-green-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Demo Booked Successfully!</h3>
        <p className="text-slate-400 max-w-sm leading-relaxed mb-6">
          Our team will reach out within 24 hours to confirm your Solar Management walkthrough.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="px-6 py-2.5 rounded-xl bg-white/8 border border-white/15 text-white text-sm font-medium hover:bg-white/12 transition-colors"
        >
          Book Another Demo
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-300 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-orange-400" />
            Full Name <span className="text-orange-500">*</span>
          </label>
          <input
            name="full_name"
            value={form.full_name}
            onChange={handleChange}
            required
            placeholder="Rajesh Kumar"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-orange-500/50 focus:bg-white/8 transition-all"
          />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-300 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-orange-400" />
            Email Address <span className="text-orange-500">*</span>
          </label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="rajesh@sunpower.com"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-orange-500/50 focus:bg-white/8 transition-all"
          />
        </div>

        {/* Phone */}
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-sm font-medium text-slate-300 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-orange-400" />
            Phone Number <span className="text-orange-500">*</span>
          </label>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            required
            placeholder="+91 98765 43210"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-orange-500/50 focus:bg-white/8 transition-all"
          />
        </div>

        {/* Demo Date */}
        <div className="space-y-1.5">
          <label htmlFor="demo_date" className="text-sm font-medium text-slate-300 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-orange-400" />
            Preferred Date <span className="text-orange-500">*</span>
          </label>
          <input
            id="demo_date"
            name="demo_date"
            type="date"
            value={form.demo_date}
            onChange={handleChange}
            required
            min={todayIsoDate()}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-orange-500/50 focus:bg-white/8 transition-all [color-scheme:dark]"
          />
        </div>

        {/* Demo Time — 12-hour clock */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-300 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-orange-400" />
            Preferred Time <span className="text-orange-500">*</span>
          </label>
          <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
            <select
              name="demo_hour"
              value={form.demo_hour}
              onChange={handleChange}
              required
              aria-label="Hour"
              className="w-full px-3 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-orange-500/50 focus:bg-white/8 transition-all appearance-none cursor-pointer"
              style={{ colorScheme: 'dark' }}
            >
              <option value="" disabled className="bg-slate-900">Hour</option>
              {hours.map((hour) => (
                <option key={hour} value={hour} className="bg-slate-900">{hour}</option>
              ))}
            </select>
            <select
              name="demo_minute"
              value={form.demo_minute}
              onChange={handleChange}
              required
              aria-label="Minute"
              className="w-full px-3 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-orange-500/50 focus:bg-white/8 transition-all appearance-none cursor-pointer"
              style={{ colorScheme: 'dark' }}
            >
              <option value="" disabled className="bg-slate-900">Min</option>
              {minutes.map((minute) => (
                <option key={minute} value={minute} className="bg-slate-900">{minute}</option>
              ))}
            </select>
            <div className="flex rounded-xl border border-white/10 overflow-hidden" role="group" aria-label="AM or PM">
              {(['AM', 'PM'] as const).map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, demo_period: period }))}
                  className={`!min-w-0 !px-3 !py-3 text-xs font-semibold transition-colors ${
                    form.demo_period === period
                      ? '!bg-orange-500 !text-white'
                      : '!bg-white/5 !text-slate-300 hover:!bg-white/10'
                  }`}
                  aria-pressed={form.demo_period === period}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-slate-300 flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-orange-400" />
          Message (Optional)
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={3}
          placeholder="Tell us which teams, workflows or handoff challenges you want covered in the demo..."
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-orange-500/50 focus:bg-white/8 transition-all resize-none"
        />
      </div>

      {slotSelected && (
        <div className="flex items-center gap-4 rounded-2xl border border-orange-500/25 bg-orange-500/10 px-4 py-3.5">
          <img
            src={DEMO_HOST.image}
            alt=""
            className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-orange-400/40"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-300">
              Demo assigned with
            </p>
            <p className="truncate text-base font-semibold text-white">{DEMO_HOST.name}</p>
            <p className="text-xs text-slate-400">{DEMO_HOST.role}</p>
          </div>
        </div>
      )}

      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-base hover:from-orange-600 hover:to-amber-600 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed shadow-xl hover:shadow-orange-500/25 hover:-translate-y-0.5"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Calendar className="w-5 h-5 text-white" />
           <span className="hidden sm:inline text-white">Schedule My Free Demo</span>
           <span className="sm:hidden text-white">Schedule Demo</span>
           
            <Send className="w-4 h-4 text-white" />
          </>
        )}
      </button>

      <p className="text-center text-xs text-slate-600">
        Free 45-minute personalised demo focused on your solar workflow.
      </p>
    </form>
  );
}
