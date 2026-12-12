import { Check, Copy, ExternalLink, MapPin, Navigation, Phone, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BUSINESS_INFO, SERVICES } from '../data/workshopData';
import { MotionReveal } from './MotionReveal';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ContactSection({ selectedService }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    vehicle: '',
    service: SERVICES[0].title,
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (!digits || digits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.vehicle.trim() || formData.vehicle.trim().length < 2) {
      nextErrors.vehicle = 'Please enter your vehicle make and model.';
    }
    if (!formData.service.trim()) {
      nextErrors.service = 'Please select the service required.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      nextErrors.message = 'Please briefly describe the issue or service needed.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const formattedMessage = [
      `Hello ${BUSINESS_INFO.name}, I would like to request a service quote:`,
      '',
      `Name: ${formData.fullName.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      `Vehicle: ${formData.vehicle.trim()}`,
      `Service Required: ${formData.service}`,
      `Message: ${formData.message.trim()}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    setSubmittedSummary(formattedMessage);
    setSubmittedUrl(whatsappUrl);
  };

  const handleCopy = async () => {
    if (!submittedSummary || !navigator?.clipboard) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedUrl('');
    setSubmittedSummary('');
    setCopied(false);
    setFormData({
      fullName: '',
      phone: '',
      vehicle: '',
      service: selectedService || SERVICES[0].title,
      message: '',
    });
  };

  return (
    <section
      id="contact"
      className="bg-[#F7F7F3] border-t border-black/10 py-20 sm:py-24"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Business Info & Direct Actions */}
          <MotionReveal className="lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                CONTACT &amp; BOOKING
              </p>
              <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#101110] tracking-[-0.01em] leading-[1.02] text-balance">
                Let&apos;s Get Your Vehicle Back on the Road.
              </h2>
              <p className="mt-4 text-base text-[#101110]/75 leading-relaxed">
                Reach out directly by phone, start a WhatsApp conversation, or send your vehicle
                details using the service request form.
              </p>

              {/* Workshop Details Block */}
              <div className="mt-8 p-6 bg-white border border-black/10 rounded-[3px] space-y-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#101110]/50 block">
                    Workshop
                  </span>
                  <p className="mt-1 font-display text-xl font-bold uppercase tracking-wide text-[#101110]">
                    {BUSINESS_INFO.name}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/8">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#101110]/50 block">
                    Phone Number
                  </span>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 inline-flex items-center gap-2 text-lg font-bold text-[#101110] hover:text-[#2563EB] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#2563EB]" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-black/8">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#101110]/50 block">
                    Address
                  </span>
                  <div className="mt-1 flex items-start gap-2.5 text-sm sm:text-[15px] text-[#101110]/85 leading-relaxed">
                    <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                    <address className="not-italic">
                      {BUSINESS_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>
              </div>

              {/* Three Prominent Actions */}
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="min-h-[48px] px-5 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.09em] inline-flex items-center justify-between transition-colors rounded-[3px]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>CALL OUR WORKSHOP</span>
                  </span>
                  <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-5 py-3.5 bg-[#101110] hover:bg-[#171817] text-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.09em] inline-flex items-center justify-between transition-colors rounded-[3px]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <WhatsAppIcon className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    <span>CHAT ON WHATSAPP</span>
                  </span>
                  <ExternalLink className="w-4 h-4 text-white/60 shrink-0" />
                </a>

                <a
                  href={BUSINESS_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] px-5 py-3.5 bg-white hover:bg-[#101110] text-[#101110] hover:text-white border border-black/15 hover:border-[#101110] text-xs sm:text-[13px] font-bold uppercase tracking-[0.09em] inline-flex items-center justify-between transition-colors rounded-[3px]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Navigation className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span>GET DIRECTIONS</span>
                  </span>
                  <ExternalLink className="w-4 h-4 opacity-50 shrink-0" />
                </a>
              </div>
            </div>
          </MotionReveal>

          {/* Right Column: Service Request Form (WhatsApp Submission Flow) */}
          <MotionReveal delay={100} className="lg:col-span-7">
            <div className="bg-white border border-black/10 rounded-[3px] p-6 sm:p-9">
              <div className="pb-6 border-b border-black/10">
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#101110]">
                  Request a Service Quote
                </h3>
                <p className="mt-1.5 text-sm text-[#101110]/70">
                  Fill in your vehicle details below to prepare and send your service request
                  directly to our workshop via WhatsApp.
                </p>
              </div>

              {submittedUrl ? (
                <div className="mt-6 space-y-5" role="status" aria-live="polite">
                  <div className="p-5 bg-[#F7F7F3] border border-[#2563EB] rounded-[3px]">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-[#2563EB] text-white flex items-center justify-center rounded-[3px] shrink-0">
                        <Check className="w-4 h-4" strokeWidth={2.5} />
                      </div>
                      <div>
                        <h4 className="font-display text-xl font-bold text-[#101110]">
                          Your Service Inquiry Is Ready
                        </h4>
                        <p className="mt-1 text-sm text-[#101110]/75">
                          Click below to open WhatsApp with your vehicle details pre-filled and send
                          directly to {BUSINESS_INFO.name}.
                        </p>
                      </div>
                    </div>

                    <pre className="mt-4 p-4 bg-white border border-black/10 rounded-[3px] text-xs sm:text-sm text-[#101110]/85 whitespace-pre-wrap font-sans leading-relaxed">
                      {submittedSummary}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[48px] px-6 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.09em] inline-flex items-center justify-center gap-2.5 transition-colors rounded-[3px]"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>SEND VIA WHATSAPP NOW</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="min-h-[48px] px-5 py-3.5 bg-white hover:bg-[#F7F7F3] text-[#101110] border border-black/15 text-xs font-bold uppercase tracking-[0.09em] inline-flex items-center justify-center gap-2 transition-colors rounded-[3px]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#2563EB]" />
                          <span>COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>COPY MESSAGE</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[48px] px-5 py-3.5 bg-[#101110] hover:bg-[#171817] text-white text-xs font-bold uppercase tracking-[0.09em] inline-flex items-center justify-center transition-colors rounded-[3px]"
                    >
                      NEW INQUIRY
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-bold uppercase tracking-[0.1em] text-[#101110] mb-2"
                      >
                        Full Name <span className="text-[#2563EB]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleChange('fullName')}
                        placeholder="e.g. Chidi Okafor"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full min-h-[46px] px-3.5 py-2.5 bg-[#F7F7F3]/60 border rounded-[3px] text-sm text-[#101110] placeholder:text-[#101110]/40 focus:bg-white focus:outline-none focus:border-[#2563EB] transition-colors ${
                          errors.fullName ? 'border-red-600' : 'border-black/15'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold uppercase tracking-[0.1em] text-[#101110] mb-2"
                      >
                        Phone Number <span className="text-[#2563EB]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange('phone')}
                        placeholder="e.g. 0803 000 0000"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full min-h-[46px] px-3.5 py-2.5 bg-[#F7F7F3]/60 border rounded-[3px] text-sm text-[#101110] placeholder:text-[#101110]/40 focus:bg-white focus:outline-none focus:border-[#2563EB] transition-colors tabular-nums ${
                          errors.phone ? 'border-red-600' : 'border-black/15'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="vehicle"
                        className="block text-xs font-bold uppercase tracking-[0.1em] text-[#101110] mb-2"
                      >
                        Vehicle Make and Model <span className="text-[#2563EB]">*</span>
                      </label>
                      <input
                        id="vehicle"
                        name="vehicle"
                        type="text"
                        value={formData.vehicle}
                        onChange={handleChange('vehicle')}
                        placeholder="e.g. Toyota Corolla 2014"
                        aria-invalid={Boolean(errors.vehicle)}
                        className={`w-full min-h-[46px] px-3.5 py-2.5 bg-[#F7F7F3]/60 border rounded-[3px] text-sm text-[#101110] placeholder:text-[#101110]/40 focus:bg-white focus:outline-none focus:border-[#2563EB] transition-colors ${
                          errors.vehicle ? 'border-red-600' : 'border-black/15'
                        }`}
                      />
                      {errors.vehicle && (
                        <p className="mt-1.5 text-xs text-red-700 font-medium">
                          {errors.vehicle}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="block text-xs font-bold uppercase tracking-[0.1em] text-[#101110] mb-2"
                      >
                        Service Required <span className="text-[#2563EB]">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange('service')}
                        className="w-full min-h-[46px] px-3.5 py-2.5 bg-[#F7F7F3]/60 border border-black/15 rounded-[3px] text-sm text-[#101110] focus:bg-white focus:outline-none focus:border-[#2563EB] transition-colors"
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.title} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                        <option value="Vehicle Inspection / Other">
                          Vehicle Inspection / Other
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-[#101110] mb-2"
                    >
                      Message <span className="text-[#2563EB]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange('message')}
                      placeholder="Describe the symptoms, warning lights, or maintenance your vehicle needs..."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full px-3.5 py-3 bg-[#F7F7F3]/60 border rounded-[3px] text-sm text-[#101110] placeholder:text-[#101110]/40 focus:bg-white focus:outline-none focus:border-[#2563EB] transition-colors resize-y ${
                        errors.message ? 'border-red-600' : 'border-black/15'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="min-h-[48px] px-7 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.09em] inline-flex items-center justify-center gap-2.5 transition-colors rounded-[3px] cursor-pointer"
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>PREPARE WHATSAPP REQUEST</span>
                    </button>
                    <span className="text-xs text-[#101110]/60">
                      Sends directly to our workshop WhatsApp (+2348065630788).
                    </span>
                  </div>
                </form>
              )}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
