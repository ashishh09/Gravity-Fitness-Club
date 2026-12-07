import { useState, useEffect, FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { CLUB_INFO, TrainingProgram } from '../data/gymData';

interface LocationAndEnquirySectionProps {
  selectedInterest: TrainingProgram['interestValue'];
}

interface FormErrors {
  fullName?: string;
  mobile?: string;
}

const INTEREST_OPTIONS: TrainingProgram['interestValue'][] = [
  'General Fitness',
  'Weight Training',
  'Cardio',
  'Zumba',
  'Other',
];

const PREFERRED_TIMES = [
  'Morning (6:00 AM - 11:00 AM)',
  'Afternoon (11:00 AM - 4:00 PM)',
  'Evening (4:00 PM - 8:00 PM)',
  'Late Evening (8:00 PM - 11:00 PM)',
];

export function LocationAndEnquirySection({ selectedInterest }: LocationAndEnquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [interestedIn, setInterestedIn] =
    useState<TrainingProgram['interestValue']>(selectedInterest);
  const [preferredTime, setPreferredTime] = useState(PREFERRED_TIMES[2]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    setInterestedIn(selectedInterest);
  }, [selectedInterest]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const digitsOnly = mobile.replace(/\D/g, '');
    const normalizedDigits =
      digitsOnly.length === 12 && digitsOnly.startsWith('91')
        ? digitsOnly.slice(2)
        : digitsOnly.length === 11 && digitsOnly.startsWith('0')
          ? digitsOnly.slice(1)
          : digitsOnly;

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    if (!/^[6-9]\d{9}$/.test(normalizedDigits)) {
      nextErrors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanMobile = mobile.trim();
    const lines = [
      'Hello Gravity Fitness Club,',
      'I would like to enquire about a gym membership.',
      '',
      `Name: ${fullName.trim()}`,
      `Mobile: ${cleanMobile}`,
      `Interested In: ${interestedIn}`,
      `Preferred Time: ${preferredTime}`,
    ];

    if (message.trim()) {
      lines.push(`Message: ${message.trim()}`);
    }

    const encodedText = encodeURIComponent(lines.join('\n'));
    const whatsappUrl = `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodedText}`;
    setSubmittedWhatsappUrl(whatsappUrl);

    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const quickWhatsappHref = `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Gravity Fitness Club, I would like to know more about membership plans and timings.'
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#080808] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A1F] mb-3">
            Visit The Club &amp; Membership Enquiry
          </p>
          <h2 className="font-display font-extrabold uppercase text-white text-4xl sm:text-5xl tracking-tight text-balance">
            FIND YOUR GRAVITY
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Location, Map & Direct Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6 bg-[#151515] border border-white/10 rounded-sm p-6 sm:p-8">
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                  {CLUB_INFO.name}
                </h3>
                <p className="text-xs text-[#FF5A1F] font-medium mt-0.5">{CLUB_INFO.marathiName}</p>
              </div>

              <div className="space-y-4 text-sm text-[#BDBDBD]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{CLUB_INFO.address}</p>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <a
                      href={CLUB_INFO.phoneHref}
                      className="text-white font-semibold hover:text-[#FF5A1F] transition-colors tabular-nums"
                    >
                      {CLUB_INFO.phoneDisplay}
                    </a>
                    <span className="block text-xs text-[#BDBDBD]">
                      Website: {CLUB_INFO.website}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-white font-semibold">{CLUB_INFO.closingTime}</p>
                    <p className="text-xs text-[#BDBDBD]">{CLUB_INFO.hoursNote}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <a
                  href={CLUB_INFO.googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#080808] hover:border-[#FF5A1F] border border-white/20 text-white font-display font-bold text-sm tracking-wider uppercase rounded-sm transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
                  <span>GET DIRECTIONS</span>
                </a>

                <a
                  href={CLUB_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#080808] hover:border-[#FF5A1F] border border-white/20 text-white font-display font-bold text-sm tracking-wider uppercase rounded-sm transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
                  <span>CALL NOW</span>
                </a>

                <a
                  href={quickWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#FF5A1F] hover:bg-[#FF733F] text-white font-display font-bold text-sm tracking-wider uppercase rounded-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WHATSAPP ENQUIRY</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-sm overflow-hidden border border-white/10 bg-[#080808] h-64 sm:h-72 relative">
              <iframe
                title="Gravity Fitness Club Bibwewadi Location Map"
                src={CLUB_INFO.googleEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            </div>
          </div>

          {/* Membership Enquiry Form */}
          <div
            id="enquiry"
            className="lg:col-span-6 bg-[#151515] border border-white/10 rounded-sm p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-white mb-2">
                MEMBERSHIP ENQUIRY
              </h3>
              <p className="text-sm text-[#BDBDBD] mb-6">
                Fill in your details below to open a pre-filled membership enquiry directly on
                WhatsApp with our Bibwewadi desk.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-white mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 bg-[#080808] border border-white/15 focus:border-[#FF5A1F] focus:outline-none rounded-sm text-sm text-white placeholder:text-white/35 transition-colors"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#FF733F] flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-mobile"
                    className="block text-xs font-semibold uppercase tracking-wider text-white mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="enquiry-mobile"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={mobile}
                    onChange={(e) => {
                      setMobile(e.target.value);
                      if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
                    }}
                    placeholder="10-digit mobile number (e.g. 9876543210)"
                    className="w-full px-4 py-3 bg-[#080808] border border-white/15 focus:border-[#FF5A1F] focus:outline-none rounded-sm text-sm text-white placeholder:text-white/35 transition-colors tabular-nums"
                  />
                  {errors.mobile && (
                    <p className="mt-1.5 text-xs text-[#FF733F] flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.mobile}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-interest"
                      className="block text-xs font-semibold uppercase tracking-wider text-white mb-1.5"
                    >
                      Interested In
                    </label>
                    <select
                      id="enquiry-interest"
                      value={interestedIn}
                      onChange={(e) =>
                        setInterestedIn(e.target.value as TrainingProgram['interestValue'])
                      }
                      className="w-full px-4 py-3 bg-[#080808] border border-white/15 focus:border-[#FF5A1F] focus:outline-none rounded-sm text-sm text-white transition-colors"
                    >
                      {INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-time"
                      className="block text-xs font-semibold uppercase tracking-wider text-white mb-1.5"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="enquiry-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-4 py-3 bg-[#080808] border border-white/15 focus:border-[#FF5A1F] focus:outline-none rounded-sm text-sm text-white transition-colors"
                    >
                      {PREFERRED_TIMES.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-white mb-1.5"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Questions about membership plans, timings, or facilities..."
                    className="w-full px-4 py-3 bg-[#080808] border border-white/15 focus:border-[#FF5A1F] focus:outline-none rounded-sm text-sm text-white placeholder:text-white/35 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#FF5A1F] hover:bg-[#FF733F] text-white font-display font-bold text-lg tracking-wider uppercase rounded-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>ENQUIRE NOW</span>
                </button>
              </form>

              {submittedWhatsappUrl && (
                <div
                  role="status"
                  className="mt-5 p-4 bg-[#080808] border border-[#FF5A1F]/50 rounded-sm space-y-2.5"
                >
                  <div className="flex items-start gap-2.5 text-sm text-white">
                    <CheckCircle2
                      className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p>
                      Your WhatsApp enquiry message is ready. If WhatsApp did not open automatically,
                      use the direct button below.
                    </p>
                  </div>
                  <a
                    href={submittedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF5A1F] hover:text-[#FF733F] transition-colors"
                  >
                    <span>OPEN WHATSAPP ENQUIRY</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <p className="mt-6 pt-4 border-t border-white/10 text-xs text-[#BDBDBD]">
              Direct WhatsApp enquiry to +{CLUB_INFO.whatsappNumber}. No personal details are stored
              on any server.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
