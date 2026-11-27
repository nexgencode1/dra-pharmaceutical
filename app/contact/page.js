import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Building,
  Factory,
  User,
  ShieldCheck,
  Award,
} from 'lucide-react';
import ContactForm from '../../components/ContactForm';
import { getDatabase } from '../../lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Contact Us & Head Office Addresses | DRA PHARMACEUTICAL',
  description:
    'Contact DRA PHARMACEUTICAL. Head Office in Kaushambi (In front of Naveen Mandi, Ashok Nagar), Manufacturing unit in Zirakpur (Punjab), Director Sharvan Singh, Manager Kuvar Singh.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact DRA PHARMACEUTICAL | Head Office & Manufacturing Units',
    description:
      'Official contact information for Head Office Kaushambi, U.P. and Manufacturing Facility Zirakpur, Punjab. Super Stockist Sandra Pharma.',
    images: [{ url: '/images/dra-logo.svg', alt: 'DRA Pharmaceutical Contacts' }],
  },
};

export default function ContactPage() {
  const db = getDatabase();
  const headOffice = db?.headOffice || {
    address: 'Ashok Nagar, Manjhanpur, Kaushambi, Uttar Pradesh - 212207',
    landmark: 'In front of Naveen Mandi, Ashok Nagar',
    phone: '8858576367',
    phoneDisplay: '+91 88585 76367',
    whatsapp: '8858576367',
  };

  const manufacturing = db?.manufacturingUnit || {
    address: 'Wadhawa Nagar, SCF-2 First Floor, Near Hotel Sangam, Dhakoli, Zirakpur, SAS Nagar, Punjab - 140603',
    phone: '9452576367',
    phoneDisplay: '+91 94525 76367',
  };

  const director = db?.executives?.director || {
    name: 'Sharvan Singh',
    role: 'Director',
    phone: '9452576367',
    phoneDisplay: '+91 94525 76367',
  };

  const manager = db?.executives?.manager || {
    name: 'Kuvar Singh',
    role: 'General Manager',
    phone: '8400204550',
    phoneDisplay: '+91 84002 04550',
  };

  const superStockist = db?.superStockist || {
    name: 'Sandra Pharma',
  };
  const baseUrl = db?.seoSettings?.canonicalUrl || 'https://drapharmaceutical.com';

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact DRA PHARMACEUTICAL',
    url: `${baseUrl}/contact`,
    mainEntity: {
      '@type': 'Organization',
      name: 'DRA PHARMACEUTICAL',
      telephone: `+91-${headOffice.phone}`,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: `+91-${headOffice.phone}`,
          contactType: 'customer support / head office inquiry',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
        {
          '@type': 'ContactPoint',
          telephone: `+91-${manufacturing.phone}`,
          contactType: 'manufacturing & supply dispatch',
          areaServed: 'IN',
        },
      ],
    },
  };

  return (
    <div className="w-full bg-slate-50 py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-blue-700 uppercase tracking-widest block">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Contact DRA PHARMACEUTICAL
          </h1>
          <p className="text-sm sm:text-base text-slate-600 font-light">
            Whether you are a prescribing physician, pharmacy chain, regional distributor, or healthcare representative,
            our doors and helplines are always open.
          </p>
        </div>

        {/* Dual Primary Addresses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Head Office (Kaushambi) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-blue-900/20 shadow-md relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-blue-900 text-white flex items-center justify-center shadow-md">
                  <Building className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider">
                  Corporate Head Office
                </span>
              </div>

              <div>
                <h3 className="text-xl font-black text-slate-900">Head Office (Kaushambi)</h3>
                <p className="text-xs text-rose-600 font-bold uppercase mt-0.5">
                  DRA PHARMACEUTICAL • A Division Starzac Formulation
                </p>
              </div>

              <div className="space-y-3 pt-2 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">{headOffice.address}</span>
                </div>

                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-900">
                  <strong className="block text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    Important Landmark:
                  </strong>
                  <span>{headOffice.landmark}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Mon - Sat: 9:00 AM to 7:00 PM</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 space-y-3">
              <a
                href={`tel:${headOffice.phone}`}
                className="w-full flex items-center justify-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold py-3 rounded-xl shadow-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-300" />
                <span>Call Head Office: {headOffice.phoneDisplay}</span>
              </a>

              <a
                href={`https://wa.me/91${headOffice.whatsapp}?text=Hello%20DRA%20Pharmaceutical%20Head%20Office,%20I%20have%20an%20inquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold py-2.5 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Official Inquiry</span>
              </a>
            </div>
          </div>

          {/* Card 2: Manufacturing & Registered Facility (Zirakpur) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-md">
                  <Factory className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider">
                  Manufacturing Hub
                </span>
              </div>

              <div>
                <h3 className="text-xl font-black text-slate-900">Manufacturing & Registered Plant</h3>
                <p className="text-xs text-slate-500 font-bold uppercase mt-0.5">
                  Zirakpur, SAS Nagar, Punjab
                </p>
              </div>

              <div className="space-y-3 pt-2 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">{manufacturing.address}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700">
                  <strong className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    Quality Certification:
                  </strong>
                  <span>WHO-GMP Compliant Production Line & Analytical Testing Lab</span>
                </div>

                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200/60 text-blue-900">
                  <strong className="block text-[11px] font-bold uppercase tracking-wider text-blue-800">
                    Super Stockist Network:
                  </strong>
                  <span>Sandra Pharma (Primary Distribution & Logistics)</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 space-y-3">
              <a
                href={`tel:${manufacturing.phone}`}
                className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-3 rounded-xl shadow-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>Call Unit: {manufacturing.phoneDisplay}</span>
              </a>

              <a
                href={`https://wa.me/91${manufacturing.phone}?text=Hello%20DRA%20Pharmaceutical%20Manufacturing%20Unit,%20I%20have%20an%20inquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-bold py-2.5 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-slate-600" />
                <span>WhatsApp Manufacturing Unit</span>
              </a>
            </div>
          </div>
        </div>

        {/* Executive Direct Helpline Strip */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-rose-400 block mb-1">
                Direct Executive Access
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Speak Directly with Company Executives
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                For high-volume institutional supplies, hospital tenders, and exclusive territorial franchises.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-auto">
              <a
                href={`tel:${director.phone}`}
                className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-all border border-white/10 flex items-center gap-3 text-left"
              >
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-[10px] text-blue-300 uppercase font-bold block">Director</span>
                  <p className="text-sm font-bold text-white">{director.name}</p>
                  <p className="text-xs text-emerald-400 font-bold">{director.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={`tel:${manager.phone}`}
                className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-all border border-white/10 flex items-center gap-3 text-left"
              >
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-300 uppercase font-bold block">General Manager</span>
                  <p className="text-sm font-bold text-white">{manager.name}</p>
                  <p className="text-xs text-emerald-400 font-bold">{manager.phoneDisplay}</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Lead Capture Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <ContactForm
              whatsappNumber={headOffice.whatsapp}
              headOfficePhone={headOffice.phone}
            />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Stockist Support: Sandra Pharma</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sandra Pharma acts as our super stockist, maintaining buffer inventories for immediate emergency
                replenishment to clinics and hospitals.
              </p>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700">
                <span className="font-bold text-slate-900 block mb-1">Key Stockist Formulations:</span>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li>Dranac-Forte TC Tablets</li>
                  <li>Lactaloss-DSF 10gm Syrup</li>
                  <li>D-P Tablets</li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <ShieldCheck className="w-5 h-5" />
                <span>Commitment to Clinical Excellence</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-light">
                "Thank You DOCTOR" is not merely our tagline; it represents our pledge to manufacture
                medicines with rigorous assay and purity checks so physicians can prescribe with 100% confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
