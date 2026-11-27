'use client';

import { useState } from 'react';
import { Phone, MessageCircle, X, User, Building } from 'lucide-react';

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
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 mb-2 w-72 sm:w-80 animate-in fade-in slide-in-from-bottom-4 duration-200 text-slate-800">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-blue-600" />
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
              className="flex items-center justify-between p-2.5 rounded-xl bg-blue-50/70 hover:bg-blue-100 transition-colors group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
                  <Building className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900">Head Office</p>
                  <p className="text-[11px] text-slate-500">Kaushambi (Inquiry)</p>
                </div>
              </div>
              <span className="text-xs font-bold text-blue-700">{headDisplay}</span>
            </a>

            {/* Director Call */}
            <a
              href={`tel:${directorPhone}`}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900">{directorName}</p>
                  <p className="text-[11px] text-slate-500">Director</p>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-700">{directorDisplay}</span>
            </a>

            {/* Manager Call */}
            <a
              href={`tel:${managerPhone}`}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center">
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
      <div className="flex flex-col gap-3">
        {/* Floating Call Button */}
        <button
          onClick={() => setShowCallMenu(!showCallMenu)}
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-blue-900 text-white shadow-xl hover:bg-blue-800 transition-all transform hover:scale-110 active:scale-95 focus:outline-none"
          aria-label="Call Contacts"
          title="Call Contacts"
        >
          <Phone className="w-6 h-6 animate-pulse" />
          <span className="absolute right-16 bg-slate-900 text-white text-xs px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow pointer-events-none">
            Call DRA Team
          </span>
        </button>

        {/* Floating WhatsApp Button */}
        <a
          href={`https://wa.me/91${whatsapp}?text=${defaultWaText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 text-white shadow-2xl hover:bg-emerald-600 transition-all transform hover:scale-110 active:scale-95 whatsapp-pulse"
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute right-16 bg-slate-900 text-white text-xs px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow pointer-events-none">
            WhatsApp Inquiry
          </span>
        </a>
      </div>
    </div>
  );
}
