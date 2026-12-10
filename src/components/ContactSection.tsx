'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Phone, MessageCircle, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { businessConfig, getWhatsAppUrl, getPhoneCallUrl } from '@/config/business';

const SERVICE_AREAS = [
  'Kolkata / Maheshtala, West Bengal',
  'Mau, Uttar Pradesh',
  'Siwan, Bihar',
  'Other / Nearby Area',
];

interface FormData {
  name: string;
  mobile: string;
  serviceArea: string;
  city: string;
  pincode: string;
  propertyType: string;
  requirement: string;
  capacityKw: string;
  discom: string;
  monthlyBill: string;
  scStCategory: string;
  preferredContact: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  name?: string;
  mobile?: string;
  city?: string;
  pincode?: string;
  consent?: string;
}

const initialForm: FormData = {
  name: '',
  mobile: '',
  serviceArea: SERVICE_AREAS[0],
  city: '',
  pincode: '',
  propertyType: 'Residential',
  requirement: 'On-Grid Solar System',
  capacityKw: '',
  discom: businessConfig.discoms[0].name,
  monthlyBill: '',
  scStCategory: 'Prefer not to disclose',
  preferredContact: 'WhatsApp',
  message: '',
  consent: false,
};

export default function ContactSection() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (data: FormData): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) next.name = 'Please enter your full name.';
    const cleanMobile = data.mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) next.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    if (!data.city.trim()) next.city = 'Please enter your city.';
    if (data.pincode && !/^\d{6}$/.test(data.pincode.trim())) next.pincode = 'PIN code must be 6 digits.';
    if (!data.consent) next.consent = 'Please provide consent to be contacted.';
    return next;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate(formData);
    if (Object.values(newErrors).some(Boolean)) {
      setErrors(newErrors);
      setTouched({ name: true, mobile: true, city: true, pincode: true, consent: true });
      return;
    }

    const message =
      `Hello ARK SOLAR AND ELECTRICALS,\n\n` +
      `I am interested in your solar solutions.\n\n` +
      `Name: ${formData.name.trim()}\n` +
      `Mobile: ${formData.mobile.trim()}\n` +
      `Service Area: ${formData.serviceArea}\n` +
      `City / Locality: ${formData.city.trim()}\n` +
      `PIN Code: ${formData.pincode.trim() || 'Not provided'}\n` +
      `Property Type: ${formData.propertyType}\n` +
      `Solar Requirement: ${formData.requirement}\n` +
      `Estimated Solar Capacity Needed: ${formData.capacityKw.trim() ? `${formData.capacityKw.trim()} kW` : 'Not sure yet'}\n` +
      `DISCOM: ${formData.discom}\n` +
      `Monthly Electricity Bill: ${formData.monthlyBill.trim() || 'Not provided'}\n` +
      (formData.serviceArea.startsWith('Kolkata') ? `SC/ST Eligibility (for WB subsidy only): ${formData.scStCategory}\n` : '') +
      `Preferred Contact Method: ${formData.preferredContact}\n` +
      `Message: ${formData.message.trim() || 'Please contact me with more details.'}\n\n` +
      `Please contact me with more details.`;

    const whatsappUrl = `https://wa.me/${businessConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
    setSubmitted(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    router.push(`/thank-you?name=${encodeURIComponent(formData.name.trim().split(' ')[0])}`);
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-3">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Get In Touch</span>
          </span>
          <h2 id="contact-heading" className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Request a Free Solar Consultation
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Share your details and our team will reach out over WhatsApp or phone.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
                <div className="absolute top-0 right-0 h-36 w-36 rounded-full bg-brand-gold/20 blur-2xl" />
              </div>

              <h3 className="text-xl font-bold mb-6">Contact Information</h3>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-gold">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-300 block font-medium">Primary Phone / WhatsApp</span>
                    <a href={getPhoneCallUrl()} className="font-bold text-white hover:text-brand-gold transition-colors text-base">
                      {businessConfig.phones.primaryDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-green-300">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-300 block font-medium">WhatsApp</span>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-brand-green-300 hover:underline text-base"
                    >
                      {businessConfig.whatsapp.displayNumber}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-300 block font-medium">Registered Office</span>
                    <p className="font-medium text-slate-100 mt-0.5 leading-snug">{businessConfig.branches[0].full}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <a
                  href={getWhatsAppUrl(businessConfig.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-whatsapp px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-brand-whatsapp-dark transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-slate-50 p-6 sm:p-10 border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Enquiry Form</h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-8">
                Submitting this form opens WhatsApp with your details pre-filled, ready to send to our team.
              </p>

              {submitted && (
                <div className="mb-6 rounded-2xl bg-brand-green-50 p-4 border border-brand-green-200 text-brand-green-900 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-green-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-xs sm:text-sm">
                    <p className="font-bold">Opening WhatsApp with your enquiry.</p>
                    <p className="mt-0.5">If it did not open, you can call us directly at {businessConfig.phones.primaryDisplay}.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!errors.name}
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue ${
                        errors.name && touched.name ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && touched.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 font-medium">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="mobile" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      id="mobile"
                      name="mobile"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="10-digit mobile number"
                      value={formData.mobile}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!errors.mobile}
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue ${
                        errors.mobile && touched.mobile ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.mobile && touched.mobile && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 font-medium">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.mobile}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="serviceArea" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Service Area
                  </label>
                  <select
                    id="serviceArea"
                    name="serviceArea"
                    value={formData.serviceArea}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
                  >
                    {SERVICE_AREAS.map((area) => (
                      <option key={area}>{area}</option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    We currently serve around our Kolkata, Mau and Siwan offices — select the nearest one or &ldquo;Other&rdquo; and tell us your location below.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="city" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      City / Locality <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!errors.city}
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue ${
                        errors.city && touched.city ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.city && touched.city && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 font-medium">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.city}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pincode" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      PIN Code
                    </label>
                    <input
                      type="text"
                      id="pincode"
                      name="pincode"
                      inputMode="numeric"
                      maxLength={6}
                      value={formData.pincode}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!errors.pincode}
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue ${
                        errors.pincode && touched.pincode ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.pincode && touched.pincode && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600 font-medium">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.pincode}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="propertyType" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Property Type
                    </label>
                    <select
                      id="propertyType"
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
                    >
                      <option>Residential</option>
                      <option>Commercial</option>
                      <option>Industrial</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="requirement" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Solar Requirement
                    </label>
                    <select
                      id="requirement"
                      name="requirement"
                      value={formData.requirement}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
                    >
                      <option>On-Grid Solar System</option>
                      <option>Off-Grid Solar System</option>
                      <option>Hybrid Solar System</option>
                      <option>Not Sure — Need Guidance</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="capacityKw" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Estimated Solar Capacity Needed (kW)
                    </label>
                    <input
                      type="number"
                      id="capacityKw"
                      name="capacityKw"
                      min="0"
                      step="0.5"
                      inputMode="decimal"
                      placeholder="e.g. 3"
                      value={formData.capacityKw}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
                    />
                    <p className="mt-1.5 text-[11px] text-slate-500">Not sure? Leave blank — we&rsquo;ll help you size it.</p>
                  </div>

                  <div>
                    <label htmlFor="discom" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Electricity Distribution Company (DISCOM)
                    </label>
                    <select
                      id="discom"
                      name="discom"
                      value={formData.discom}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
                    >
                      {businessConfig.discoms.map((d) => (
                        <option key={d.name}>{d.name}</option>
                      ))}
                      <option>Other / Not Sure</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="monthlyBill" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Average Monthly Electricity Bill (Optional)
                  </label>
                  <input
                    type="text"
                    id="monthlyBill"
                    name="monthlyBill"
                    placeholder="e.g. ₹3,000"
                    value={formData.monthlyBill}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {formData.serviceArea.startsWith('Kolkata') && (
                    <div>
                      <label htmlFor="scStCategory" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        SC/ST Category (Optional)
                      </label>
                      <select
                        id="scStCategory"
                        name="scStCategory"
                        value={formData.scStCategory}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
                      >
                        <option>Prefer not to disclose</option>
                        <option>SC</option>
                        <option>ST</option>
                        <option>Other / General Category</option>
                      </select>
                      <p className="mt-1.5 text-[11px] text-slate-500">
                        Used only to check eligibility for West Bengal&rsquo;s additional SC/ST solar assistance. We do
                        not collect caste certificates or identity documents through this form.
                      </p>
                    </div>
                  )}

                  <div>
                    <label htmlFor="preferredContact" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Preferred Contact Method
                    </label>
                    <select
                      id="preferredContact"
                      name="preferredContact"
                      value={formData.preferredContact}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
                    >
                      <option>WhatsApp</option>
                      <option>Phone Call</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Additional Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-brand-blue"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-blue focus-visible:outline-brand-blue"
                  />
                  <label htmlFor="consent" className="text-xs text-slate-600 leading-relaxed">
                    I consent to being contacted by {businessConfig.name} via phone or WhatsApp regarding my enquiry.{' '}
                    <span className="text-red-600">*</span>
                  </label>
                </div>
                {errors.consent && touched.consent && (
                  <p className="flex items-center gap-1 text-xs text-red-600 font-medium -mt-3">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.consent}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 py-4 text-base font-bold text-white shadow-lg hover:bg-brand-blue-700 transition-all focus-visible:outline-slate-900"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit &amp; Open in WhatsApp</span>
                </button>

                <p className="text-[11px] text-slate-500 text-center">
                  Your details are sent directly to us via WhatsApp and are not stored on this website.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
