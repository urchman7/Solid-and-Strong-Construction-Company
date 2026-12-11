import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, formatWhatsAppDigits, submitInquiry } from '../lib/cmsService';
import type { SiteConfig } from '../types';
import { SocialLinksBar } from './SocialLinksBar';

export const CONSTRUCTION_SECTORS = [
  'Commercial Building',
  'Residential Building',
  'Residential Estate',
  'Civil Infrastructure',
  'Industrial & Logistics',
  'Institutional / Renovation',
  'Others',
] as const;

const OTHER_SECTOR_CHOICES = [
  'Private Duplex / Bungalow',
  'Apartment / Block of Flats',
  'Hospital / Medical Centre',
  'School / Academic Complex',
  'Hotel & Hospitality',
  'Warehouse & Factory',
  'Church / Event Auditorium',
  'Drainage & Road Works',
];

interface ContactViewProps {
  siteConfig: SiteConfig;
  prefilledSubject?: string;
  initialSector?: string;
}

export function ContactView({
  siteConfig,
  prefilledSubject = '',
  initialSector = 'Commercial Building',
}: ContactViewProps) {
  const isKnownPreset = (CONSTRUCTION_SECTORS as readonly string[]).includes(initialSector);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState<string>(
    isKnownPreset ? initialSector : 'Others'
  );
  const [customProjectType, setCustomProjectType] = useState<string>(
    !isKnownPreset && initialSector ? initialSector : ''
  );
  const [location, setLocation] = useState('');
  const [budgetRange, setBudgetRange] = useState('₦100M – ₦500M');
  const [message, setMessage] = useState(
    prefilledSubject ? `Inquiry regarding project reference: ${prefilledSubject}\n` : ''
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!initialSector) return;
    if ((CONSTRUCTION_SECTORS as readonly string[]).includes(initialSector)) {
      setProjectType(initialSector);
    } else {
      setProjectType('Others');
      setCustomProjectType(initialSector);
    }
  }, [initialSector]);

  const handleSpotMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--lx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--ly', `${e.clientY - rect.top}px`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (phone.trim().length < 5) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (projectType === 'Others' && customProjectType.trim().length < 2) {
      setErrorMsg('Please choose or specify the type of construction project you want.');
      return;
    }
    if (location.trim().length < 2) {
      setErrorMsg('Please specify the project site location.');
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg('Please describe your construction requirements.');
      return;
    }

    const resolvedSector =
      projectType === 'Others' ? `Others: ${customProjectType.trim()}` : projectType;

    setSubmitting(true);
    const payload = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      projectType: resolvedSector,
      location: location.trim(),
      budgetRange,
      message: message.trim(),
    };

    try {
      await submitInquiry(payload);
    } catch (err) {
      console.warn('Inquiry log fallback:', err);
    } finally {
      const targetUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, payload);
      setWhatsappUrl(targetUrl);
      setSubmitting(false);

      const anchor = document.createElement('a');
      anchor.href = targetUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.click();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
          Tenders &amp; Project Inquiries
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#08295E]">
          Contact Our Engineering Desk
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2">
          Complete the project brief below to log your request in our system and continue directly in WhatsApp with our project directors.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Card */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 hover:border-[#0C3B82]/35 transition-colors duration-200">
          {whatsappUrl ? (
            <div className="py-6 space-y-5">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold text-[#08295E]">
                  Inquiry Logged — Ready for WhatsApp
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Your project details have been saved for {siteConfig.companyName}. If WhatsApp did not open automatically in a new tab, click below to send your pre-filled brief directly.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold btn-reactive"
                >
                  <MessageCircle className="w-4 h-4" />
                  Continue to WhatsApp Chat
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setWhatsappUrl(null);
                    setMessage('');
                  }}
                  className="px-5 py-3.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-[#0F172A] hover:text-[#F5B400] hover:border-[#0F172A] btn-reactive cursor-pointer"
                >
                  Submit Another Brief
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800 font-medium"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Engr. Samuel Adeyemi"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-400 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#0C3B82]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-400 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#0C3B82]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08062629810"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-400 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#0C3B82]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Construction Sector
                  </label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-400 text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0C3B82] cursor-pointer"
                  >
                    {CONSTRUCTION_SECTORS.map((sec) => (
                      <option key={sec} value={sec}>
                        {sec}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {projectType === 'Others' && (
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
                  <div>
                    <label
                      htmlFor="custom-sector-input"
                      className="block text-xs font-semibold text-[#08295E] mb-1.5"
                    >
                      Specify What You Want to Build
                    </label>
                    <input
                      id="custom-sector-input"
                      type="text"
                      required
                      value={customProjectType}
                      onChange={(e) => setCustomProjectType(e.target.value)}
                      placeholder="Select a quick option below or type your project type..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm hover:border-[#0C3B82]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0C3B82]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs text-slate-500">Quick choices (click to select):</p>
                    <div className="flex flex-wrap gap-2">
                      {OTHER_SECTOR_CHOICES.map((choice) => {
                        const selected = customProjectType === choice;
                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => setCustomProjectType(choice)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 cursor-pointer btn-reactive ${
                              selected
                                ? 'bg-[#08295E] text-white border-[#08295E]'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-[#0F172A] hover:border-[#0F172A] hover:text-[#F5B400]'
                            }`}
                          >
                            {choice}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Project Site Location
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Victoria Island, Lagos"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-400 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#0C3B82]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Estimated Project Budget
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-400 text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0C3B82] cursor-pointer"
                  >
                    <option>Under ₦100M</option>
                    <option>₦100M – ₦500M</option>
                    <option>₦500M – ₦2B</option>
                    <option>₦2B+</option>
                    <option>Tender / To be discussed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Project Scope &amp; Timeline Details
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share plot size, number of floors, structural stage, or expected mobilization date..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-400 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#0C3B82]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F5B400] hover:bg-[#0F172A] hover:text-[#F5B400] border border-transparent hover:border-[#0F172A] disabled:opacity-60 text-[#08295E] text-sm font-bold shadow-sm hover:shadow-md btn-reactive cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Saving & Opening WhatsApp...' : 'Submit & Redirect to WhatsApp'}
              </button>
            </form>
          )}
        </div>

        {/* Direct Company Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div
            onMouseMove={handleSpotMove}
            className="bg-[#08295E] text-white rounded-2xl p-7 space-y-5 shadow-lg dark-card-reactive"
          >
            <h2 className="relative z-10 font-display text-xl font-bold">Direct Company Desk</h2>
            <p className="relative z-10 text-sm text-slate-200 leading-relaxed">
              Speak directly with our tender estimation and civil engineering directors for site inspections, BOQ reviews, and feasibility studies.
            </p>
            <ul className="relative z-10 space-y-4 text-sm">
              <li className="flex items-start gap-3 hover:translate-x-1 transition-transform duration-200">
                <MapPin className="w-5 h-5 text-[#F5B400] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Head Office</p>
                  <p className="text-slate-300">{siteConfig.hqAddress}</p>
                </div>
              </li>
              <li className="flex items-start gap-3 hover:translate-x-1 transition-transform duration-200">
                <Phone className="w-5 h-5 text-[#F5B400] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Telephone</p>
                  <a
                    href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}
                    className="text-slate-300 hover:text-[#F5B400] transition-colors tabular-nums"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 hover:translate-x-1 transition-transform duration-200">
                <Mail className="w-5 h-5 text-[#F5B400] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Corporate Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-slate-300 hover:text-[#F5B400] transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </li>
            </ul>

            <a
              href={`https://wa.me/${formatWhatsAppDigits(siteConfig.whatsappNumber)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold shadow-md hover:shadow-lg btn-reactive"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp ({siteConfig.whatsappNumber})
            </a>

            <div className="relative z-10 pt-4 border-t border-white/15 space-y-2.5">
              <p className="text-xs font-semibold text-[#F5B400]">Social Media Channels</p>
              <SocialLinksBar siteConfig={siteConfig} variant="dark" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
