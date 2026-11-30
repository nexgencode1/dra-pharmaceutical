'use client';

import { useState } from 'react';
import { Send, CheckCircle2, MessageCircle, AlertCircle, Phone, Sparkles } from 'lucide-react';

export default function ContactForm({ whatsappNumber, headOfficePhone }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'General Doctor / Distributor Inquiry',
    city: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSuccess(true);
        setFormData({
          name: '',
          phone: '',
          email: '',
          subject: 'General Doctor / Distributor Inquiry',
          city: '',
          message: '',
        });
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to send message. Please call or WhatsApp us.');
      }
    } catch (err) {
      setError('An error occurred. Please contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  const waText = encodeURIComponent(
    `Hello DRA Pharmaceutical, I would like to inquire about your products. Name: ${formData.name || ''}, City: ${formData.city || ''}, Inquiry: ${formData.message || ''}`
  );

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-100 shadow-sm space-y-6">
      <div className="border-b border-slate-100 pb-4">
        <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest block mb-1">
          Direct Lead Capture
        </span>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900">
          Send Us an Official Inquiry
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          For distributor partnerships, medical representative ties, or doctor product inquiries.
        </p>
      </div>

      {success ? (
        <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h4 className="text-base font-bold text-emerald-950">Inquiry Logged Successfully!</h4>
          <p className="text-xs text-emerald-700 max-w-sm mx-auto">
            Our Head Office desk in Kaushambi has received your message and will connect with you promptly.
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="text-xs text-emerald-800 font-bold underline pt-2"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Your Full Name / Clinic <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Dr. Sharvan Singh"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-slate-50/50"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Contact Phone Number <span className="text-rose-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. 8858576367"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-slate-50/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your.email@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-slate-50/50"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                City & State <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="e.g. Kaushambi, Prayagraj, Zirakpur"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-slate-50/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Purpose of Inquiry
            </label>
            <select
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-white text-slate-800"
            >
              <option value="General Doctor / Distributor Inquiry">General Doctor / Distributor Inquiry</option>
              <option value="DP PRO DHA Nutrition Powder Supply">DP PRO DHA Nutrition Powder Supply</option>
              <option value="DRAVIT Multivitamin Syrup Supply">DRAVIT Multivitamin Syrup Supply</option>
              <option value="Shan OK Energy Sachet Supply">Shan OK Energy Sachet Supply</option>
              <option value="D-P Tablets Supply">D-P Tablets Supply</option>
              <option value="PCD Pharma Franchise Opportunity">PCD Pharma Franchise Opportunity</option>
              <option value="Super Stockist Sandra Pharma Coordination">Super Stockist Sandra Pharma Coordination</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Message / Specific Requirements
            </label>
            <textarea
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about your requirements, required quantity, or queries..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-slate-50/50"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 via-teal-700 to-emerald-800 hover:from-emerald-700 hover:to-teal-800 text-white font-bold text-sm py-3.5 rounded-xl shadow-md shadow-emerald-700/20 transition-all hover:shadow-lg disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{loading ? 'Submitting...' : 'Submit Official Inquiry to Head Office'}</span>
          </button>

          <div className="pt-2 text-center">
            <span className="text-[11px] text-slate-400">Prefer instant messaging?</span>
            <a
              href={`https://wa.me/91${whatsappNumber}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 ml-2"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
