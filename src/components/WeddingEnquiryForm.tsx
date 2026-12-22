import { FormEvent, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { BusinessConfig, buildWhatsAppUrl, formatCanadianDate } from '../data/BusinessConfig';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  weddingDate: string;
  venue: string;
  city: string;
  services: string[];
  weddingStyle: string;
  guestCount: string;
  requirements: string;
  marketingConsent: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  weddingDate?: string;
  city?: string;
  services?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  weddingDate: '',
  venue: '',
  city: 'Vancouver, BC',
  services: [],
  weddingStyle: BusinessConfig.weddingStyleOptions[0],
  guestCount: '',
  requirements: '',
  marketingConsent: false,
};

interface WeddingEnquiryFormProps {
  onOpenPrivacy: () => void;
}

export function WeddingEnquiryForm({ onOpenPrivacy }: WeddingEnquiryFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>('');
  const [copiedMessage, setCopiedMessage] = useState(false);

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Please enter a contact number.';
    } else if (form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.weddingDate) {
      next.weddingDate = 'Please select your preferred wedding date.';
    }
    if (!form.city.trim()) {
      next.city = 'Please enter your wedding city.';
    }
    if (form.services.length === 0) {
      next.services = 'Please choose at least one service.';
    }
    return next;
  };

  const buildMessageFromForm = (): string => {
    const formattedDate = formatCanadianDate(form.weddingDate);
    const lines = [
      'Hello Rah Decor!',
      '',
      'I am interested in enquiring about your wedding planning and decoration services.',
      '',
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Wedding Date: ${formattedDate || form.weddingDate}`,
      `Event Location / Venue: ${form.venue.trim() || 'To be confirmed'}`,
      `City: ${form.city.trim()}`,
      `Services Required: ${form.services.join(', ')}`,
      `Preferred Wedding Style: ${form.weddingStyle}`,
    ];

    if (form.guestCount.trim()) {
      lines.push(`Estimated Guest Count: ${form.guestCount.trim()}`);
    }
    if (form.requirements.trim()) {
      lines.push(`Additional Details: ${form.requirements.trim()}`);
    }
    lines.push(`Optional Marketing Updates: ${form.marketingConsent ? 'Yes' : 'No'}`);
    lines.push('');
    lines.push('Could you please share the next steps?');
    lines.push('Thank you.');
    return lines.join('\n');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const message = buildMessageFromForm();
    const url = buildWhatsAppUrl(message);
    setSubmittedMessage(message);
    setSubmittedUrl(url);
    setCopiedMessage(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2600);
    } catch {
      // Fallback ignored cleanly when clipboard API is unavailable
    }
  };

  const inputBase =
    'w-full border border-[#E7E0D5] bg-[#FAF8F3] px-4 py-3 text-[15px] text-[#242321] placeholder:text-[#81776B]/70 transition-colors focus:border-[#B89658] focus:bg-[#FFFFFF] focus:outline-none';

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="border-b border-[#E7E0D5] bg-[#FFFFFF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-[700px] text-center">
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#B89658]">
            Wedding Enquiry
          </p>
          <h2
            id="enquiry-heading"
            className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-normal leading-[1.12] text-[#242321]"
          >
            Tell Us About{' '}
            <span className="font-editorial italic text-[#352E28]">Your Celebration.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-[1.72] text-[#81776B]">
            Complete the details below to prepare a personalised WhatsApp enquiry for Rah Decor.
            This form does not store data on a server or automatically confirm a booking.
          </p>
        </div>

        {/* Form card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-12 border border-[#E7E0D5] bg-[#FAF8F3] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Full name */}
            <div>
              <label htmlFor="enquiry-name" className="mb-2 block text-[12px] font-medium uppercase tracking-[0.14em] text-[#352E28]">
                Full Name <span className="text-[#B89658]" aria-hidden="true">*</span>
              </label>
              <input
                id="enquiry-name"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={form.fullName}
                onChange={(e) => {
                  setForm({ ...form, fullName: e.target.value });
                  if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                }}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'error-name' : undefined}
                placeholder="Your full name"
                className={inputBase}
              />
              {errors.fullName && (
                <p id="error-name" role="alert" className="mt-1.5 text-[12.5px] text-[#8A3B2B]">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email address */}
            <div>
              <label htmlFor="enquiry-email" className="mb-2 block text-[12px] font-medium uppercase tracking-[0.14em] text-[#352E28]">
                Email Address <span className="text-[#B89658]" aria-hidden="true">*</span>
              </label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(e) => {
                  setForm({ ...form, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                placeholder="you@example.ca"
                className={inputBase}
              />
              {errors.email && (
                <p id="error-email" role="alert" className="mt-1.5 text-[12.5px] text-[#8A3B2B]">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Contact number */}
            <div>
              <label htmlFor="enquiry-phone" className="mb-2 block text-[12px] font-medium uppercase tracking-[0.14em] text-[#352E28]">
                Contact Number <span className="text-[#B89658]" aria-hidden="true">*</span>
              </label>
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={form.phone}
                onChange={(e) => {
                  setForm({ ...form, phone: e.target.value });
                  if (errors.phone) setErrors({ ...errors, phone: undefined });
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'error-phone' : undefined}
                placeholder="+1 236-000-0000"
                className={inputBase}
              />
              {errors.phone && (
                <p id="error-phone" role="alert" className="mt-1.5 text-[12.5px] text-[#8A3B2B]">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Wedding date */}
            <div>
              <label htmlFor="enquiry-date" className="mb-2 block text-[12px] font-medium uppercase tracking-[0.14em] text-[#352E28]">
                Wedding Date <span className="text-[#B89658]" aria-hidden="true">*</span>
              </label>
              <input
                id="enquiry-date"
                name="weddingDate"
                type="date"
                required
                value={form.weddingDate}
                onChange={(e) => {
                  setForm({ ...form, weddingDate: e.target.value });
                  if (errors.weddingDate) setErrors({ ...errors, weddingDate: undefined });
                }}
                aria-invalid={Boolean(errors.weddingDate)}
                aria-describedby={errors.weddingDate ? 'error-date' : undefined}
                className={`${inputBase} tabular-nums`}
              />
              {form.weddingDate && !errors.weddingDate && (
                <p className="mt-1.5 text-[12px] text-[#81776B]">
                  Selected date: {formatCanadianDate(form.weddingDate)} (Pacific Time)
                </p>
              )}
              {errors.weddingDate && (
                <p id="error-date" role="alert" className="mt-1.5 text-[12.5px] text-[#8A3B2B]">
                  {errors.weddingDate}
                </p>
              )}
            </div>

            {/* Venue */}
            <div>
              <label htmlFor="enquiry-venue" className="mb-2 block text-[12px] font-medium uppercase tracking-[0.14em] text-[#352E28]">
                Event Location or Venue
              </label>
              <input
                id="enquiry-venue"
                name="venue"
                type="text"
                value={form.venue}
                onChange={(e) => setForm({ ...form, venue: e.target.value })}
                placeholder="Venue name (if confirmed)"
                className={inputBase}
              />
            </div>

            {/* City */}
            <div>
              <label htmlFor="enquiry-city" className="mb-2 block text-[12px] font-medium uppercase tracking-[0.14em] text-[#352E28]">
                City <span className="text-[#B89658]" aria-hidden="true">*</span>
              </label>
              <input
                id="enquiry-city"
                name="city"
                type="text"
                required
                value={form.city}
                onChange={(e) => {
                  setForm({ ...form, city: e.target.value });
                  if (errors.city) setErrors({ ...errors, city: undefined });
                }}
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? 'error-city' : undefined}
                placeholder="Vancouver, BC"
                className={inputBase}
              />
              {errors.city && (
                <p id="error-city" role="alert" className="mt-1.5 text-[12.5px] text-[#8A3B2B]">
                  {errors.city}
                </p>
              )}
            </div>

            {/* Services required (multi-select) */}
            <fieldset className="md:col-span-2">
              <legend className="mb-3 block text-[12px] font-medium uppercase tracking-[0.14em] text-[#352E28]">
                Services Required <span className="text-[#B89658]" aria-hidden="true">*</span>
              </legend>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {BusinessConfig.enquiryServiceOptions.map((option) => {
                  const selected = form.services.includes(option);
                  return (
                    <label
                      key={option}
                      className={`flex min-h-[46px] items-center gap-3 border px-3.5 py-2.5 text-[13.5px] transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#B89658] bg-[#E8DCC5]/45 text-[#242321]'
                          : 'border-[#E7E0D5] bg-[#FFFFFF] text-[#352E28] hover:border-[#B89658]/60'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleService(option)}
                        className="h-4 w-4 accent-[#B89658] shrink-0"
                      />
                      <span className="leading-snug">{option}</span>
                    </label>
                  );
                })}
              </div>
              {errors.services && (
                <p role="alert" className="mt-2 text-[12.5px] text-[#8A3B2B]">
                  {errors.services}
                </p>
              )}
            </fieldset>

            {/* Preferred wedding style */}
            <div>
              <label htmlFor="enquiry-style" className="mb-2 block text-[12px] font-medium uppercase tracking-[0.14em] text-[#352E28]">
                Preferred Wedding Style
              </label>
              <select
                id="enquiry-style"
                name="weddingStyle"
                value={form.weddingStyle}
                onChange={(e) => setForm({ ...form, weddingStyle: e.target.value })}
                className={inputBase}
              >
                {BusinessConfig.weddingStyleOptions.map((style) => (
                  <option key={style} value={style}>
                    {style}
                  </option>
                ))}
              </select>
            </div>

            {/* Guest count (optional) */}
            <div>
              <label htmlFor="enquiry-guests" className="mb-2 block text-[12px] font-medium uppercase tracking-[0.14em] text-[#352E28]">
                Estimated Guest Count <span className="normal-case tracking-normal text-[#81776B]">(optional)</span>
              </label>
              <input
                id="enquiry-guests"
                name="guestCount"
                type="number"
                min={1}
                inputMode="numeric"
                value={form.guestCount}
                onChange={(e) => setForm({ ...form, guestCount: e.target.value })}
                placeholder="e.g. 120"
                className={`${inputBase} tabular-nums`}
              />
            </div>

            {/* Additional requirements */}
            <div className="md:col-span-2">
              <label htmlFor="enquiry-requirements" className="mb-2 block text-[12px] font-medium uppercase tracking-[0.14em] text-[#352E28]">
                Additional Requirements
              </label>
              <textarea
                id="enquiry-requirements"
                name="requirements"
                rows={4}
                value={form.requirements}
                onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                placeholder="Share your colour palette, inspiration ideas or any details you would like to discuss."
                className={inputBase}
              />
            </div>
          </div>

          {/* Privacy notice & separate optional marketing consent */}
          <div className="mt-8 space-y-4 border-t border-[#E7E0D5] pt-6">
            <p className="text-[13px] leading-[1.68] text-[#81776B]">
              <strong className="font-medium text-[#352E28]">Privacy Notice:</strong> Details you
              enter stay in your browser to prepare your WhatsApp message to Rah Decor (
              {BusinessConfig.business.displayPhone}). Read our{' '}
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="underline decoration-[#B89658] underline-offset-4 transition-colors hover:text-[#242321] cursor-pointer"
              >
                Privacy Policy
              </button>
              . Submitting an enquiry does not automatically confirm a booking.
            </p>

            <label className="flex items-start gap-3 text-[13px] leading-[1.6] text-[#352E28] cursor-pointer">
              <input
                type="checkbox"
                checked={form.marketingConsent}
                onChange={(e) => setForm({ ...form, marketingConsent: e.target.checked })}
                className="mt-1 h-4 w-4 accent-[#B89658] shrink-0"
              />
              <span>
                Optional: I would be open to receiving occasional seasonal inspiration or updates
                from Rah Decor if offered in the future. (Not required to submit an enquiry.)
              </span>
            </label>
          </div>

          {/* Primary form action button */}
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#242321] px-8 text-[13px] font-medium uppercase tracking-[0.12em] text-[#FAF8F3] transition-colors hover:bg-[#352E28] sm:w-auto cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Inquire on WhatsApp</span>
            </button>
            <p className="text-[12.5px] text-[#81776B]">
              Fields marked with <span className="text-[#B89658]">*</span> are required.
            </p>
          </div>

          {/* Validation error summary banner */}
          {Object.keys(errors).length > 0 && (
            <div
              role="alert"
              className="mt-6 border border-[#8A3B2B]/30 bg-[#FFFFFF] px-5 py-4 text-[13.5px] text-[#8A3B2B]"
            >
              Please review the highlighted fields above before preparing your WhatsApp enquiry.
            </div>
          )}

          {/* Success panel with direct WhatsApp link & copy fallback */}
          {submittedUrl && (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 border border-[#B89658] bg-[#FFFFFF] p-6 sm:p-7"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#B89658]">
                Enquiry Ready for WhatsApp
              </p>
              <h3 className="mt-2 font-serif text-[1.65rem] text-[#242321]">
                Continue to WhatsApp to Send Your Enquiry
              </h3>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#81776B]">
                Your wedding details have been formatted below. Tap the button to open WhatsApp
                with Rah Decor ({BusinessConfig.business.displayPhone}) and send your message.
              </p>

              <pre className="mt-4 max-h-[220px] overflow-y-auto whitespace-pre-wrap border border-[#E7E0D5] bg-[#FAF8F3] p-4 font-sans text-[13px] leading-[1.65] text-[#352E28]">
                {submittedMessage}
              </pre>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#25D366] px-6 text-[13px] font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#1fae54]"
                >
                  <span>Open WhatsApp Chat</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#E7E0D5] px-5 text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#242321] transition-colors hover:border-[#242321] cursor-pointer"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="h-4 w-4 text-[#B89658]" aria-hidden="true" />
                      <span>Message Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
