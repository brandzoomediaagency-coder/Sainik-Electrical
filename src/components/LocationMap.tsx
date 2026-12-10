import { MapPin, Navigation, Phone, ExternalLink, Building2 } from 'lucide-react';
import { businessConfig, getPhoneCallUrl } from '@/config/business';

function mapsEmbedUrl(address: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

export default function LocationMap() {
  return (
    <section id="location" aria-labelledby="location-heading" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-blue bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100 mb-3">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Our Locations</span>
          </span>
          <h2 id="location-heading" className="font-display text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            Registered Office &amp; Branch Offices
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            {businessConfig.name} operates from a registered office in Kolkata with branch offices in Mau (Uttar
            Pradesh) and Siwan (Bihar).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {businessConfig.branches.map((branch) => (
            <div key={branch.id} className="flex flex-col rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden">
              <div className="relative h-48 w-full bg-slate-200">
                <iframe
                  title={`Map showing ${branch.label}`}
                  src={mapsEmbedUrl(branch.full)}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-brand-blue-50 px-3 py-1 text-xs font-bold text-brand-blue border border-brand-blue-100 mb-3">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{branch.kind === 'registered-office' ? 'Registered Office' : 'Branch Office'}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-2">{branch.label.split('—')[1]?.trim() || branch.label}</h3>

                  <div className="flex items-start gap-2.5 text-sm text-slate-700">
                    <MapPin className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      {branch.addressLines.map((line, i) => (
                        <p key={i} className="leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  {branch.phone && (
                    <div className="mt-4 flex items-center gap-2.5 text-sm">
                      <Phone className="h-4 w-4 text-brand-green shrink-0" aria-hidden="true" />
                      <a href={getPhoneCallUrl(branch.phone)} className="font-bold text-slate-900 hover:text-brand-blue transition-colors">
                        {branch.phoneDisplay}
                      </a>
                    </div>
                  )}
                </div>

                <a
                  href={branch.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-xs font-bold text-white shadow-md hover:bg-slate-800 transition-colors"
                >
                  <Navigation className="h-4 w-4 text-brand-gold" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
