import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyInfo';

export default function ContactAndFooter({ prefillService, prefillLocation, prefillNote }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: prefillService || COMPANY_INFO.services[0].title,
    location: prefillLocation || 'Tirupati, Andhra Pradesh',
    message: prefillNote || '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState('');
  const [preparedSummary, setPreparedSummary] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null | 'ready' | 'error'

  useEffect(() => {
    if (prefillService) {
      setFormData((prev) => ({ ...prev, service: prefillService }));
    }
  }, [prefillService]);

  useEffect(() => {
    if (prefillLocation) {
      setFormData((prev) => ({ ...prev, location: prefillLocation }));
    }
  }, [prefillLocation]);

  useEffect(() => {
    if (prefillNote) {
      setFormData((prev) => ({ ...prev, message: prefillNote }));
    }
  }, [prefillNote]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = formData.phone.replace(/[^0-9]/g, '');
    const normalizedDigits = digitsOnly.length === 12 && digitsOnly.startsWith('91')
      ? digitsOnly.slice(2)
      : digitsOnly.length === 11 && digitsOnly.startsWith('0')
        ? digitsOnly.slice(1)
        : digitsOnly;

    if (!/^[6-9]\d{9}$/.test(normalizedDigits)) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.service) {
      nextErrors.service = 'Please select a solar service.';
    }

    if (!formData.location.trim()) {
      nextErrors.location = 'Please enter your city or locality.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (!validate()) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);

    const subject = `Solar Enquiry: ${formData.service} — ${formData.fullName.trim()}`;
    const bodyText = [
      `Hello Medha Enterprises Team,`,
      ``,
      `I would like to request a solar consultation / quotation.`,
      ``,
      `Full Name: ${formData.fullName.trim()}`,
      `Phone Number: ${formData.phone.trim()}`,
      `Email Address: ${formData.email.trim()}`,
      `Service Interested In: ${formData.service}`,
      `Location: ${formData.location.trim()}`,
      `Message: ${formData.message.trim() || 'Please contact me to discuss site feasibility and pricing.'}`,
    ].join('\n');

    const mailtoUrl = `mailto:${COMPANY_INFO.contact.emailDisplay}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

    setTimeout(() => {
      setPreparedMailto(mailtoUrl);
      setPreparedSummary(bodyText);
      setIsSubmitting(false);
      setSubmitStatus('ready');

      try {
        window.location.href = mailtoUrl;
      } catch {
        // Fallback links remain visible below
      }
    }, 300);
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* SECTION 11 & 13: Enquiry Form & Contact Section */}
      <section id="contact" className="py-16 sm:py-24 bg-medha-light/60 border-b border-slate-200/80">
        <div className="section-container max-w-6xl">
          {/* 2-Column Contact Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT: Functional Validated Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-subtle">
              <h3 className="text-xl font-bold text-medha-ink mb-1">
                Request Your Solar Consultation
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                Fill in your details to prepare a direct email enquiry for our Tirupati solar team.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="enquiry-name" className="block text-xs font-semibold text-medha-ink mb-1.5">
                      Full Name <span className="text-medha-orange">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Your full name"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-medha-light/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medha-orange ${
                        errors.fullName ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-medha-ink mb-1.5">
                      Phone Number <span className="text-medha-orange">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="10-digit mobile number"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-medha-light/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medha-orange ${
                        errors.phone ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email Address */}
                  <div>
                    <label htmlFor="enquiry-email" className="block text-xs font-semibold text-medha-ink mb-1.5">
                      Email Address <span className="text-medha-orange">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-medha-light/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medha-orange ${
                        errors.email ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Service Interested In */}
                  <div>
                    <label htmlFor="enquiry-service" className="block text-xs font-semibold text-medha-ink mb-1.5">
                      Service Interested In <span className="text-medha-orange">*</span>
                    </label>
                    <select
                      id="enquiry-service"
                      value={formData.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-medha-light/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medha-orange ${
                        errors.service ? 'border-red-400' : 'border-slate-200'
                      }`}
                    >
                      {COMPANY_INFO.services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="PM Surya Ghar Subsidy Enquiry">PM Surya Ghar Subsidy Enquiry</option>
                    </select>
                    {errors.service && (
                      <p className="text-[11px] text-red-600 mt-1">{errors.service}</p>
                    )}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label htmlFor="enquiry-location" className="block text-xs font-semibold text-medha-ink mb-1.5">
                    Location / Locality <span className="text-medha-orange">*</span>
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    placeholder="e.g. Postal Colony, Tirupati"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-medha-light/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medha-orange ${
                      errors.location ? 'border-red-400' : 'border-slate-200'
                    }`}
                  />
                  {errors.location && (
                    <p className="text-[11px] text-red-600 mt-1">{errors.location}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="enquiry-message" className="block text-xs font-semibold text-medha-ink mb-1.5">
                    Message / Monthly Electricity Bill Details
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share your roof type, average monthly power bill, or preferred callback time..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-medha-light/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-medha-orange"
                  />
                </div>

                {/* Validation Error Banner */}
                {submitStatus === 'error' && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Please review the highlighted fields before sending your enquiry.</span>
                  </div>
                )}

                {/* Honest Email-Client Delivery Feedback (No fabricated backend confirmation) */}
                {submitStatus === 'ready' && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
                    <div className="flex items-start gap-2.5 text-emerald-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div className="text-xs leading-relaxed">
                        <p className="font-bold">Enquiry draft prepared for {COMPANY_INFO.contact.emailDisplay}</p>
                        <p className="text-emerald-800 mt-0.5">
                          Your device&apos;s email app was triggered to send this enquiry directly (this static website does not store form data on a server). You can also reopen your email client, copy the details, or call us directly:
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={preparedMailto}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-medha-ink text-white text-xs font-semibold hover:bg-medha-orange transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-emerald-300 text-emerald-900 text-xs font-semibold hover:bg-emerald-100 transition-colors"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied Details' : 'Copy Enquiry Text'}</span>
                      </button>
                      <a
                        href={COMPANY_INFO.contact.phoneTel}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-emerald-300 text-emerald-900 text-xs font-semibold hover:bg-emerald-100 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call {COMPANY_INFO.contact.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-medha-orange hover:bg-medha-orange-hover text-white text-sm font-bold shadow-md transition-all active:scale-[0.99] disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Preparing Enquiry...' : 'Prepare & Send Solar Enquiry'}</span>
                </button>
              </form>
            </div>

            {/* RIGHT: Verified Office Contact Details & Map */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-subtle space-y-5">
                <h3 className="text-lg font-bold text-medha-ink">
                  Contact Information
                </h3>

                <a
                  href={COMPANY_INFO.contact.phoneTel}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-medha-light/70 hover:bg-medha-orange/10 border border-slate-200/80 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-medha-orange/15 text-medha-orange flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      Phone
                    </span>
                    <span className="text-base font-bold text-medha-ink group-hover:text-medha-orange transition-colors">
                      {COMPANY_INFO.contact.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.contact.emailMailto}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-medha-light/70 hover:bg-medha-blue/10 border border-slate-200/80 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-medha-blue/15 text-medha-blue flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      Email
                    </span>
                    <span className="text-sm font-bold text-medha-ink group-hover:text-medha-blue transition-colors break-all">
                      {COMPANY_INFO.contact.emailDisplay}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-medha-light/70 border border-slate-200/80">
                  <div className="w-10 h-10 rounded-xl bg-medha-ink text-medha-amber flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      {COMPANY_INFO.location.officeTitle}
                    </span>
                    <address className="not-italic text-xs sm:text-sm text-medha-ink font-medium leading-relaxed mt-0.5">
                      {COMPANY_INFO.location.addressLines.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </address>
                    <a
                      href={COMPANY_INFO.location.mapPlaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-medha-blue hover:text-medha-orange mt-2"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Map Card */}
              <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-subtle">
                <div className="h-64 sm:h-72">
                  <iframe
                    title="Medha Enterprises — Tirupati District Head Office (Korramenugunta, Tirupati)"
                    src={COMPANY_INFO.location.mapEmbedUrl}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="px-4 py-2.5 bg-medha-light/80 border-t border-slate-200/80 flex items-center justify-between gap-2 text-[11px] text-slate-600">
                  <span className="truncate font-medium">
                    DOOR NO-19-3-1/B2/A6, 6th Cross, Postal Colony, Korramenugunta, Tirupati-517501
                  </span>
                  <a
                    href={COMPANY_INFO.location.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-medha-blue hover:text-medha-orange shrink-0"
                  >
                    Directions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: Multi-Column Footer + Sleek Dark Template Bottom Bar */}
      <footer className="bg-medha-ink text-slate-300">
        <div className="section-container max-w-6xl py-7 md:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-10 items-start">
            {/* Column 1: Logo & Tagline */}
            <div className="space-y-2.5 md:space-y-4">
              <div className="inline-flex items-center gap-2 bg-white rounded-lg md:rounded-xl px-2.5 py-1.5 md:px-3 md:py-2">
                <img
                  src="/images/branding/logo.jpeg"
                  alt="Medha Enterprises Logo"
                  className="h-7 md:h-9 w-auto object-contain"
                  onError={(e) => {
                    e.currentTarget.src = '/images/branding/medha-logo.svg';
                  }}
                />
              </div>
              <div>
                <h4 className="text-xs md:text-sm font-extrabold text-white tracking-wide uppercase">
                  {COMPANY_INFO.legalName}
                </h4>
                <p className="text-[11px] md:text-xs font-semibold text-medha-amber mt-0.5">
                  {COMPANY_INFO.tagline}
                </p>
              </div>
              <p className="hidden md:block text-xs text-slate-400 leading-relaxed">
                Providing residential, commercial, and outdoor solar energy solutions across Tirupati, Andhra Pradesh.
              </p>
            </div>

            {/* Column 2: Quick Links (Desktop / Tablet) */}
            <div className="hidden md:block">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-xs">
                {COMPANY_INFO.navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href.substring(1))}
                      className="text-slate-400 hover:text-medha-amber transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Our Services (Desktop / Tablet) */}
            <div className="hidden md:block">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                Our Services
              </h4>
              <ul className="space-y-2.5 text-xs">
                {COMPANY_INFO.services.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      onClick={(e) => scrollToSection(e, 'services')}
                      className="text-slate-400 hover:text-medha-amber transition-colors"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Info */}
            <div>
              <h4 className="text-[11px] md:text-xs font-bold uppercase tracking-wider text-white mb-2.5 md:mb-4">
                {COMPANY_INFO.location.officeTitle}
              </h4>
              <ul className="space-y-2 md:space-y-3 text-[11px] md:text-xs text-slate-400">
                <li>
                  <a href={COMPANY_INFO.contact.phoneTel} className="hover:text-white transition-colors font-semibold text-slate-200">
                    {COMPANY_INFO.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={COMPANY_INFO.contact.emailMailto} className="hover:text-white transition-colors break-all">
                    {COMPANY_INFO.contact.emailDisplay}
                  </a>
                </li>
                <li className="leading-snug md:leading-relaxed">
                  <span className="md:hidden">
                    DOOR NO-19-3-1/B2/A6, 6th Cross, Postal Colony, Korramenugunta, {COMPANY_INFO.location.city}-{COMPANY_INFO.location.pincode}
                  </span>
                  <span className="hidden md:inline">
                    {COMPANY_INFO.location.fullAddress}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sleek Dark Template Bottom Bar */}
        <div className="border-t border-white/10 bg-[#0D1015]">
          <div className="section-container max-w-6xl py-3 md:py-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 md:gap-4">
            <div className="flex items-center gap-2 md:gap-3 text-[11px] md:text-xs text-slate-400">
              <span className="font-bold text-white uppercase tracking-wider">
                {COMPANY_INFO.name}
              </span>
              <span>•</span>
              <span>© {new Date().getFullYear()} All rights reserved.</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              <a href="#services" onClick={(e) => scrollToSection(e, 'services')} className="hover:text-white transition-colors">
                Services
              </a>
              <a href="#scheme" onClick={(e) => scrollToSection(e, 'scheme')} className="hover:text-white transition-colors">
                Scheme
              </a>
              <a href="#calculator" onClick={(e) => scrollToSection(e, 'calculator')} className="hover:text-white transition-colors">
                Calculator
              </a>
              <a href="#faqs" onClick={(e) => scrollToSection(e, 'faqs')} className="hover:text-white transition-colors">
                FAQs
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center gap-1.5 px-3 py-1 md:px-3.5 md:py-1.5 rounded-full bg-medha-amber hover:bg-medha-orange text-medha-ink hover:text-white text-[10px] md:text-[11px] font-bold tracking-normal normal-case transition-colors"
              >
                <span>Contact us</span>
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
