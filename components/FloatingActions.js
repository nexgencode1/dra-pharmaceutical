'use client';

import { useState } from 'react';
import { Phone, X, User, Building } from 'lucide-react';

function WhatsAppIcon({ className = "w-7 h-7" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.371s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}

export default function FloatingActions({ initialData }) {
  const [showCallMenu, setShowCallMenu] = useState(false);

  const headPhone = initialData?.headOffice?.phone || '8858576367';
  const headDisplay = initialData?.headOffice?.phoneDisplay || '+91 88585 76367';
  const whatsapp = initialData?.headOffice?.whatsapp || '8858576367';

  const directorName = initialData?.executives?.director?.name || 'Sharvan Singh';
  const directorPhone = initialData?.executives?.director?.phone || '9452576367';
  const directorDisplay = initialData?.executives?.director?.phoneDisplay || '+91 94525 76367';

  const managerName = initialData?.executives?.manager?.name || 'Kuvar Singh';
  const managerPhone = initialData?.executives?.manager?.phone || '8400204550';
  const managerDisplay = initialData?.executives?.manager?.phoneDisplay || '+91 84002 04550';

  const defaultWaText = encodeURIComponent(
    'Hello DRA Pharmaceutical, I have an inquiry regarding your pharmaceutical formulations & distribution.'
  );

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Quick Call Modal/Menu Popup */}
      {showCallMenu && (
        <div className="bg-white rounded-2xl shadow-2xl border border-emerald-100 p-4 mb-2 w-72 sm:w-80 animate-in fade-in slide-in-from-bottom-4 duration-200 text-slate-800">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              Direct Contacts
            </span>
            <button
              onClick={() => setShowCallMenu(false)}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2.5">
            {/* Head Office Call */}
            <a
              href={`tel:${headPhone}`}
              className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50/70 hover:bg-emerald-100 transition-colors group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-700 text-white flex items-center justify-center">
                  <Building className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900">Head Office</p>
                  <p className="text-[11px] text-slate-500">Kaushambi (Inquiry)</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-800">{headDisplay}</span>
            </a>

            {/* Director Call */}
            <a
              href={`tel:${directorPhone}`}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900">{directorName}</p>
                  <p className="text-[11px] text-slate-500">Director</p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-800">{directorDisplay}</span>
            </a>

            {/* Manager Call */}
            <a
              href={`tel:${managerPhone}`}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900">{managerName}</p>
                  <p className="text-[11px] text-slate-500">General Manager</p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-700">{managerDisplay}</span>
            </a>
          </div>
        </div>
      )}

      {/* Floating Buttons Row / Stack */}
      <div className="flex flex-col gap-3.5">
        {/* Floating Call Button (Premium Slate & Emerald Phone Icon - No Red) */}
        <button
          onClick={() => setShowCallMenu(!showCallMenu)}
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-2xl transition-all transform hover:scale-110 active:scale-95 focus:outline-none border-2 border-white/90"
          aria-label="Direct Call Helpline"
          title="Direct Call Helpline"
        >
          <Phone className="w-6 h-6 animate-pulse text-emerald-400" />
          <span className="absolute right-16 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl font-bold pointer-events-none">
            Direct Helpline: {headDisplay}
          </span>
        </button>

        {/* Floating Real WhatsApp Button */}
        <a
          href={`https://wa.me/91${whatsapp}?text=${defaultWaText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-2xl transition-all transform hover:scale-110 active:scale-95 whatsapp-pulse border-2 border-white/90"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <WhatsAppIcon className="w-8 h-8 text-white fill-white" />
          <span className="absolute right-16 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl font-bold pointer-events-none">
            Chat on WhatsApp
          </span>
        </a>
      </div>
    </div>
  );
}
