'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Lock,
  LogOut,
  Pill,
  Inbox,
  Settings,
  Globe,
  Plus,
  Trash2,
  Edit3,
  Save,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Phone,
  MessageCircle,
  Building,
  Factory,
  User,
  Award,
  Search,
  Sparkles,
  Download,
  Upload,
  FileSpreadsheet,
  Mail,
  MapPin,
  HelpCircle,
  Check,
  Eye,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  const [dbData, setDbData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');

  // Inquiries Filter & Search
  const [inquirySearch, setInquirySearch] = useState('');
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState('All');

  // Editing state for products
  const [editingProduct, setEditingProduct] = useState(null);
  const [isNewProduct, setIsNewProduct] = useState(false);

  // Settings local state
  const [settingsForm, setSettingsForm] = useState(null);

  // Backup restore file input ref
  const fileInputRef = useRef(null);

  // Upload & Status states
  const [uploading, setUploading] = useState(false);
  const [systemStatus, setSystemStatus] = useState(null);

  const fetchStatus = async () => {
    try {
      const res = await fetch('/api/status');
      if (res.ok) {
        const data = await res.json();
        setSystemStatus(data);
      }
    } catch (e) {
      // ignore
    }
  };

  const handleFileUpload = async (file, folder = 'general') => {
    if (!file) return null;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    try {
      setUploading(true);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        showToastMsg(`Image uploaded successfully (${data.provider === 'cloudinary' ? 'Cloudinary CDN' : 'Local Storage'})`);
        return data.url;
      } else {
        alert(data.error || 'Upload failed');
        return null;
      }
    } catch (err) {
      alert('Upload error');
      return null;
    } finally {
      setUploading(false);
    }
  };

  // Load database
  const loadData = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        setDbData(data);
        setSettingsForm(data);
      }
      fetchStatus();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedAuth = localStorage.getItem('dra_admin_auth');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
      loadData();
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        localStorage.setItem('dra_admin_auth', 'true');
        setAuthError('');
        loadData();
      } else {
        setAuthError(data.error || 'Invalid administrator username or password.');
      }
    } catch (err) {
      // Offline fallback
      const validUsers = ['admin', 'drapharma'];
      const validPass = ['dra2026', 'admin123', 'dra@123'];
      if (validUsers.includes(username.toLowerCase().trim()) && validPass.includes(password.trim())) {
        setIsAuthenticated(true);
        localStorage.setItem('dra_admin_auth', 'true');
        setAuthError('');
        loadData();
      } else {
        setAuthError('Invalid administrator credentials.');
      }
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('dra_admin_auth');
  };

  const showToastMsg = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  };

  // Delete Inquiry
  const handleDeleteInquiry = async (id) => {
    if (!confirm('Are you sure you want to delete this customer inquiry?')) return;
    try {
      const res = await fetch(`/api/inquiries?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        showToastMsg('Inquiry deleted successfully');
        loadData();
      }
    } catch (err) {
      alert('Failed to delete inquiry');
    }
  };

  // Toggle Inquiry Status
  const handleToggleInquiryStatus = async (inq) => {
    const nextStatus = inq.status === 'New' ? 'Contacted' : inq.status === 'Contacted' ? 'Closed' : 'New';
    try {
      const res = await fetch('/api/inquiries', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: inq.id, status: nextStatus }),
      });
      if (res.ok) {
        showToastMsg(`Inquiry marked as ${nextStatus}`);
        loadData();
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  // Export Inquiries to CSV
  const handleExportCSV = () => {
    const inqs = dbData?.inquiries || [];
    if (inqs.length === 0) {
      alert('No inquiries available to export.');
      return;
    }
    const headers = ['Date', 'Name', 'Phone', 'Email', 'City', 'Subject', 'Medicine', 'Status', 'Message'];
    const rows = inqs.map((i) => [
      new Date(i.createdAt).toLocaleString(),
      `"${(i.name || '').replace(/"/g, '""')}"`,
      `"${(i.phone || '').replace(/"/g, '""')}"`,
      `"${(i.email || '').replace(/"/g, '""')}"`,
      `"${(i.city || '').replace(/"/g, '""')}"`,
      `"${(i.subject || '').replace(/"/g, '""')}"`,
      `"${(i.productName || i.productSlug || '').replace(/"/g, '""')}"`,
      `"${(i.status || '').replace(/"/g, '""')}"`,
      `"${(i.message || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `dra_pharmaceutical_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToastMsg('Inquiries exported to CSV successfully');
  };

  // Save or Update Product
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const method = isNewProduct ? 'POST' : 'PUT';
      const res = await fetch('/api/products', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingProduct),
      });

      if (res.ok) {
        showToastMsg(isNewProduct ? 'Product formulation created successfully' : 'Product updated successfully');
        setEditingProduct(null);
        setIsNewProduct(false);
        loadData();
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to save product');
      }
    } catch (err) {
      alert('Error saving product');
    }
  };

  // Delete Product
  const handleDeleteProduct = async (slug, name) => {
    if (!confirm(`Are you sure you want to delete formulation "${name}"? This action cannot be undone.`)) return;
    try {
      const res = await fetch(`/api/products?slug=${slug}`, { method: 'DELETE' });
      if (res.ok) {
        showToastMsg(`Product "${name}" deleted`);
        loadData();
      }
    } catch (err) {
      alert('Error deleting product');
    }
  };

  // Save Settings
  const handleSaveSettings = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsForm),
      });

      if (res.ok) {
        showToastMsg('Configuration saved & published live!');
        loadData();
      } else {
        alert('Failed to save settings');
      }
    } catch (err) {
      alert('Error saving settings');
    }
  };

  // Backup Database Download
  const handleBackupDownload = () => {
    if (!dbData) return;
    const jsonStr = JSON.stringify(dbData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dra_pharmaceutical_db_backup_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToastMsg('Database backup downloaded successfully');
  };

  // Restore Database Upload
  const handleRestoreFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (!parsed.company || !parsed.products) {
          alert('Invalid database format. Must contain company and products data.');
          return;
        }

        if (confirm('Restoring will overwrite current database records. Proceed?')) {
          const res = await fetch('/api/settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ __restoreFullDatabase: true, data: parsed }),
          });

          if (res.ok) {
            showToastMsg('Database restored successfully!');
            loadData();
          } else {
            alert('Failed to restore database');
          }
        }
      } catch (err) {
        alert('Error parsing uploaded JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Add new FAQ
  const handleAddFaq = () => {
    const newFaq = {
      id: `faq-${Date.now()}`,
      question: 'New Question regarding DRA Pharmaceutical?',
      answer: 'Answer to provide detailed clinical and operational guidance.',
    };
    const updatedFaqs = [...(settingsForm.faqs || []), newFaq];
    setSettingsForm({ ...settingsForm, faqs: updatedFaqs });
  };

  // Delete FAQ
  const handleDeleteFaq = (id) => {
    const updatedFaqs = (settingsForm.faqs || []).filter((f) => f.id !== id);
    setSettingsForm({ ...settingsForm, faqs: updatedFaqs });
  };

  // -------------------------------------------------------------
  // LOGIN SCREEN
  // -------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-700/50 space-y-6">
          <div className="text-center space-y-3">
            <div className="relative w-16 h-16 mx-auto rounded-2xl overflow-hidden shadow-md bg-white flex items-center justify-center border border-slate-200">
              <Image
                src="/images/dp-logo.jpg"
                alt="DP Logo"
                width={56}
                height={56}
                className="object-contain"
                priority
              />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">DRA PHARMACEUTICAL</h1>
              <p className="text-xs text-rose-600 font-extrabold uppercase tracking-wider mt-0.5">
                (A Division Starzac Formulation)
              </p>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Corporate Administrative & Content Portal
            </p>
          </div>

          {authError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Administrator Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter admin username (e.g. admin)..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm"
                  required
                />
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Master Security Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter administrator password..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm"
                  required
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Configured via .env: <code className="bg-slate-100 px-1 py-0.5 rounded font-mono font-bold text-slate-800">admin</code> / <code className="bg-slate-100 px-1 py-0.5 rounded font-mono font-bold text-slate-800">dra2026</code></span>
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 hover:from-blue-800 hover:to-indigo-950 text-white font-bold py-3 rounded-xl text-sm shadow-md transition-all hover:shadow-lg"
            >
              Sign In to Admin Panel
            </button>
          </form>

          <div className="text-center pt-2 border-t border-slate-100">
            <Link href="/" className="text-xs font-semibold text-blue-600 hover:underline">
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const products = dbData?.products || [];
  const inquiries = dbData?.inquiries || [];
  const seo = settingsForm?.seoSettings || {};
  const company = settingsForm?.company || {};

  // Filtered inquiries
  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch =
      (inq.name || '').toLowerCase().includes(inquirySearch.toLowerCase()) ||
      (inq.phone || '').includes(inquirySearch) ||
      (inq.city || '').toLowerCase().includes(inquirySearch.toLowerCase()) ||
      (inq.productName || inq.productSlug || '').toLowerCase().includes(inquirySearch.toLowerCase()) ||
      (inq.subject || '').toLowerCase().includes(inquirySearch.toLowerCase());

    const matchesStatus =
      inquiryStatusFilter === 'All' ? true : (inq.status || 'New').toLowerCase() === inquiryStatusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen flex bg-slate-100 text-slate-800 font-sans">
      {/* Hidden File Input for Restore */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleRestoreFile}
        accept=".json"
        className="hidden"
      />

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-bold animate-in fade-in slide-in-from-top-3 duration-200">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Enterprise Left Sidebar */}
      <aside className="w-64 bg-slate-950 text-slate-300 flex flex-col justify-between shrink-0 h-screen sticky top-0 border-r border-slate-800 shadow-xl z-30 select-none">
        {/* Sidebar Top: Logo & System Header */}
        <div>
          <div className="p-5 border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white flex items-center justify-center p-1 shrink-0 border border-slate-700 shadow-sm">
                <Image
                  src="/images/dp-logo.jpg"
                  alt="DP Logo"
                  width={34}
                  height={34}
                  className="object-contain"
                />
              </div>
              <div className="min-w-0">
                <h2 className="font-black text-sm tracking-tight text-white truncate">
                  DRA PHARMA
                </h2>
                <span className="text-[10px] font-bold text-rose-400 block truncate uppercase">
                  Starzac Formulation
                </span>
              </div>
            </div>

            {/* Cloud & Database Status Badge */}
            <div className="mt-3.5 p-2 rounded-xl bg-slate-900 border border-slate-800 text-[10px] space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-semibold">Database:</span>
                <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {systemStatus?.database?.mode === 'mongodb' ? 'MongoDB Atlas' : 'Local JSON DB'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-semibold">Media CDN:</span>
                <span className="font-bold text-blue-400">
                  {systemStatus?.storage?.mode === 'cloudinary' ? 'Cloudinary CDN' : 'Local Storage'}
                </span>
              </div>
            </div>
          </div>

          {/* Sidebar Nav Items */}
          <nav className="p-3 space-y-1 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all ${
                activeTab === 'overview'
                  ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Dashboard</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${activeTab === 'overview' ? 'bg-blue-700 text-white' : 'text-slate-500'}`}>
                Overview
              </span>
            </button>

            <button
              onClick={() => setActiveTab('inquiries')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all ${
                activeTab === 'inquiries'
                  ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Inbox className="w-4 h-4 shrink-0" />
                <span>Inquiries & Leads</span>
              </div>
              {inquiries.length > 0 && (
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${activeTab === 'inquiries' ? 'bg-white text-blue-900' : 'bg-rose-600 text-white'}`}>
                  {inquiries.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all ${
                activeTab === 'products'
                  ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Pill className="w-4 h-4 shrink-0" />
                <span>Formulations</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${activeTab === 'products' ? 'bg-blue-800 text-white' : 'bg-slate-800 text-slate-300'}`}>
                {products.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('seo')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all ${
                activeTab === 'seo'
                  ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 shrink-0" />
                <span>Geo-SEO & Webmaster</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all ${
                activeTab === 'settings'
                  ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Settings className="w-4 h-4 shrink-0" />
                <span>Company & Addresses</span>
              </div>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-800/80 space-y-1.5 text-xs">
          <button
            onClick={handleBackupDownload}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-all font-semibold"
          >
            <Download className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Backup Database</span>
          </button>

          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-all font-semibold"
          >
            <div className="flex items-center gap-2.5">
              <ExternalLink className="w-4 h-4 text-blue-400 shrink-0" />
              <span>View Live Website</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono">↗</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition-all font-semibold"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area on Right */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-x-hidden">
        {/* Top bar inside Content Area */}
        <header className="bg-white border-b border-slate-200 px-6 sm:px-8 py-4 sticky top-0 z-20 flex items-center justify-between gap-4 shadow-2xs">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight capitalize">
              {activeTab === 'overview' && 'Executive Dashboard'}
              {activeTab === 'inquiries' && 'Inquiry & Lead Management'}
              {activeTab === 'products' && 'Formulation Catalog'}
              {activeTab === 'seo' && 'Geo-SEO & Search Engine Indexing'}
              {activeTab === 'settings' && 'Corporate Configuration & Directory'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              DRA Pharmaceutical • Control Suite • Production Active
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-600">
              <User className="w-3.5 h-3.5 text-blue-600" />
              <span>Super Administrator</span>
            </div>

            <button
              onClick={handleBackupDownload}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">Export DB</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-6 sm:p-8 flex-1 max-w-7xl w-full mx-auto">
        {/* ========================================================= */}
        {/* TAB 1: DASHBOARD OVERVIEW */}
        {/* ========================================================= */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Top Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Formulations
                  </span>
                  <p className="text-2xl font-black text-slate-900">{products.length}</p>
                  <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">WHO-GMP Standard</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Pill className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Customer Leads
                  </span>
                  <p className="text-2xl font-black text-slate-900">{inquiries.length}</p>
                  <p className="text-[11px] text-blue-600 font-semibold mt-0.5">
                    {inquiries.filter((i) => i.status === 'New').length} Pending Actions
                  </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <Inbox className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Geo-SEO Targeting
                  </span>
                  <p className="text-lg font-black text-slate-900">UP & Punjab</p>
                  <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">Schema.org Active</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Super Stockist
                  </span>
                  <p className="text-base font-black text-slate-900">Sandra Pharma</p>
                  <p className="text-[11px] text-amber-600 font-semibold mt-0.5">Prime Supply Partner</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Cloud Services & Database Health Banner */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <h4 className="text-sm font-black text-slate-900">Cloud Infrastructure & Storage Health</h4>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full self-start sm:self-auto">
                  Production Hybrid Engine
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* MongoDB Status */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200 font-bold">
                    🍃
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-slate-900">MongoDB Database:</strong>
                      {systemStatus?.database?.mongoConfigured ? (
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Cloud Atlas Active
                        </span>
                      ) : (
                        <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Local DB Active (data/db.json)
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {systemStatus?.database?.mongoConfigured
                        ? 'Real-time synchronization with MongoDB database enabled.'
                        : 'Persistent JSON database active with zero latency. Add MONGODB_URI in .env to connect MongoDB Atlas.'}
                    </p>
                  </div>
                </div>

                {/* Cloudinary Status */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200 font-bold">
                    ☁️
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-slate-900">Cloudinary Media CDN:</strong>
                      {systemStatus?.storage?.cloudinaryConfigured ? (
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Cloud CDN Active ({systemStatus.storage.cloudinaryCloudName})
                        </span>
                      ) : (
                        <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                          Local Uploads Active (/public/uploads)
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {systemStatus?.storage?.cloudinaryConfigured
                        ? 'Uploaded images stream globally through Cloudinary CDN.'
                        : 'Uploads saved locally to /public/uploads/. Add CLOUDINARY_CLOUD_NAME in .env to activate Cloud CDN.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Launch & Workflow Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div
                onClick={() => {
                  setEditingProduct({
                    name: '',
                    slug: '',
                    genericName: '',
                    composition: '',
                    category: 'Pain Management & Anti-Inflammatory',
                    dosageForm: 'Film Coated Tablet',
                    packaging: '10 x 10 Alu-Alu Strip',
                    prescriptionRequired: true,
                    featured: true,
                    image: '/images/products/dranac-forte-tc.svg',
                    shortDesc: '',
                    indications: [],
                    mechanism: '',
                    dosageGuidance: 'As directed by physician.',
                    storageInstructions: 'Store in cool dry place.',
                    seoTitle: '',
                    seoDescription: '',
                    seoKeywords: '',
                  });
                  setIsNewProduct(true);
                  setActiveTab('products');
                }}
                className="bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 text-white p-6 rounded-2xl shadow-sm cursor-pointer hover:shadow-lg transition-all hover:-translate-y-0.5 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center">
                    <Plus className="w-5 h-5" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-blue-300 group-hover:translate-x-1 transition-transform" />
                </div>
                <h4 className="text-base font-bold text-white mb-1">Add New Medicine Formulation</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Add drug specifications, indications, composition, packaging, and dedicated SEO tags.
                </p>
              </div>

              <div
                onClick={() => setActiveTab('inquiries')}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs cursor-pointer hover:shadow-md transition-all hover:-translate-y-0.5 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <Inbox className="w-5 h-5" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </div>
                <h4 className="text-base font-bold text-slate-900 mb-1">View Leads & Inquiries</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Export leads to CSV, trigger 1-click WhatsApp or Phone calls with doctors and stockists.
                </p>
              </div>

              <div
                onClick={() => setActiveTab('seo')}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs cursor-pointer hover:shadow-md transition-all hover:-translate-y-0.5 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
                    <Globe className="w-5 h-5" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </div>
                <h4 className="text-base font-bold text-slate-900 mb-1">Configure Geo-SEO & Meta</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Manage Kaushambi and Zirakpur geographic tags, Google Search Console, and live SERP preview.
                </p>
              </div>
            </div>

            {/* Recent Inquiries Quick Table */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Inbox className="w-5 h-5 text-blue-900" />
                  <h3 className="text-base font-black text-slate-900">Recent Customer Inquiries & Leads</h3>
                </div>
                <button
                  onClick={() => setActiveTab('inquiries')}
                  className="text-xs font-bold text-blue-700 hover:underline"
                >
                  View All ({inquiries.length}) →
                </button>
              </div>

              {inquiries.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">No inquiries received yet.</p>
              ) : (
                <div className="space-y-3">
                  {inquiries.slice(0, 3).map((inq) => (
                    <div
                      key={inq.id}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <strong className="text-slate-900 font-bold">{inq.name}</strong>
                          <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full">
                            {inq.status || 'New'}
                          </span>
                        </div>
                        <p className="text-slate-500 text-[11px] mt-0.5">
                          Phone: <strong>{inq.phone}</strong> {inq.city ? `• City: ${inq.city}` : ''}
                        </p>
                        {inq.message && <p className="text-slate-600 line-clamp-1 mt-1 italic">"{inq.message}"</p>}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={`tel:${inq.phone}`}
                          className="bg-blue-50 text-blue-700 hover:bg-blue-100 p-2 rounded-lg"
                          title="Call Lead"
                        >
                          <Phone className="w-4 h-4" />
                        </a>
                        <a
                          href={`https://wa.me/91${inq.phone}?text=Hello%20${encodeURIComponent(inq.name)},%20this%20is%20from%20DRA%20Pharmaceutical.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 p-2 rounded-lg"
                          title="WhatsApp Lead"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: INQUIRIES & LEADS CRM (SEARCH, FILTER, EXPORT) */}
        {/* ========================================================= */}
        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-black text-slate-900">Inquiry & Lead Management</h3>
                <p className="text-xs text-slate-500">
                  Doctor inquiries, distributor franchise proposals, and patient formulation queries.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={handleExportCSV}
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs transition-colors"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Export to CSV</span>
                </button>
                <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-2 rounded-xl">
                  Total: {inquiries.length}
                </span>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="Search by name, phone, city, medicine..."
                  value={inquirySearch}
                  onChange={(e) => setInquirySearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>

              <div className="flex items-center gap-1.5 self-start sm:self-auto overflow-x-auto text-xs font-bold">
                {['All', 'New', 'Contacted', 'Closed'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setInquiryStatusFilter(status)}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${
                      inquiryStatusFilter === status
                        ? 'bg-blue-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {filteredInquiries.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                <Inbox className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p>No customer inquiries match the current search or filter.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-5 rounded-2xl border border-slate-200 hover:border-blue-300 transition-all bg-white shadow-xs space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                      <div className="flex items-center gap-3 flex-wrap">
                        <strong className="text-sm font-bold text-slate-900">{inq.name}</strong>
                        {inq.city && (
                          <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                            {inq.city}
                          </span>
                        )}
                        <button
                          onClick={() => handleToggleInquiryStatus(inq)}
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                            inq.status === 'New'
                              ? 'bg-rose-100 text-rose-800'
                              : inq.status === 'Contacted'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          Status: {inq.status || 'New'} (Click to change)
                        </button>
                      </div>

                      <span className="text-[11px] text-slate-400">
                        {inq.createdAt ? new Date(inq.createdAt).toLocaleString() : ''}
                      </span>
                    </div>

                    <div className="text-xs text-slate-700 space-y-1">
                      <p>
                        <strong className="text-slate-900">Phone:</strong> {inq.phone}
                        {inq.email && (
                          <span>
                            {' '}| <strong className="text-slate-900">Email:</strong> {inq.email}
                          </span>
                        )}
                      </p>
                      <p>
                        <strong className="text-slate-900">Subject:</strong> {inq.subject}
                        {(inq.productName || inq.productSlug) && (
                          <span className="text-blue-700 font-semibold"> ({inq.productName || inq.productSlug})</span>
                        )}
                      </p>
                      {inq.message && (
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-600 mt-2">
                          {inq.message}
                        </div>
                      )}
                    </div>

                    <div className="pt-2 flex items-center justify-between text-xs flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${inq.phone}`}
                          className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 font-bold px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call Lead</span>
                        </a>

                        <a
                          href={`https://wa.me/91${inq.phone}?text=Hello%20${encodeURIComponent(inq.name)},%20this%20is%20from%20DRA%20Pharmaceutical%20Head%20Office%20regarding%20your%20inquiry.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 font-bold px-3 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp Lead</span>
                        </a>

                        {inq.email && (
                          <a
                            href={`mailto:${inq.email}?subject=DRA%20Pharmaceutical%20Inquiry%20Response`}
                            className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-700 font-bold px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Email</span>
                          </a>
                        )}
                      </div>

                      <button
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="text-rose-600 hover:text-rose-800 p-1.5 rounded-lg hover:bg-rose-50 transition-colors"
                        title="Delete Inquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: PRODUCTS & MEDICINES (ADD / EDIT / SEO) */}
        {/* ========================================================= */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Header / Add Product Button */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-slate-900">Medicines & Therapeutic Formulations</h3>
                <p className="text-xs text-slate-500">
                  Manage medicine portfolio, compositions, indications, mechanisms, and dedicated SEO tags.
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingProduct({
                    name: '',
                    slug: '',
                    genericName: '',
                    composition: '',
                    category: 'Pain Management & Anti-Inflammatory',
                    dosageForm: 'Film Coated Tablet',
                    packaging: '10 x 10 Alu-Alu Strip',
                    prescriptionRequired: true,
                    featured: true,
                    image: '/images/products/dranac-forte-tc.svg',
                    shortDesc: '',
                    indications: [],
                    mechanism: '',
                    dosageGuidance: 'As directed by the registered medical practitioner.',
                    storageInstructions: 'Store in a cool, dry place protected from light and moisture.',
                    seoTitle: '',
                    seoDescription: '',
                    seoKeywords: '',
                  });
                  setIsNewProduct(true);
                }}
                className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Formulation</span>
              </button>
            </div>

            {/* Product Edit / Create Form Modal */}
            {editingProduct && (
              <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-blue-900/30 shadow-lg space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Pill className="w-5 h-5 text-blue-900" />
                    <h4 className="text-base font-black text-slate-900">
                      {isNewProduct ? 'Create New Medicine Formulation' : `Edit Formulation: ${editingProduct.name}`}
                    </h4>
                  </div>
                  <button
                    onClick={() => setEditingProduct(null)}
                    className="text-xs font-bold text-slate-400 hover:text-slate-600"
                  >
                    Cancel
                  </button>
                </div>

                <form onSubmit={handleSaveProduct} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Brand Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        placeholder="e.g. Dranac-Forte TC Tablets"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        URL Slug (Leave blank for auto-generation)
                      </label>
                      <input
                        type="text"
                        value={editingProduct.slug || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, slug: e.target.value })}
                        placeholder="e.g. dranac-forte-tc-tablets"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Active Salt Composition *
                      </label>
                      <input
                        type="text"
                        required
                        value={editingProduct.composition}
                        onChange={(e) => setEditingProduct({ ...editingProduct, composition: e.target.value })}
                        placeholder="e.g. Trypsin Chymotrypsin 50000 AU + Paracetamol 325mg + Aceclofenac 100mg"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Therapeutic Category
                      </label>
                      <input
                        type="text"
                        value={editingProduct.category || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                        placeholder="e.g. Pain Management & Anti-Inflammatory"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Dosage Form
                      </label>
                      <input
                        type="text"
                        value={editingProduct.dosageForm || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, dosageForm: e.target.value })}
                        placeholder="e.g. Film Coated Tablet, Oral Suspension, Syrup"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Packaging Breakdown
                      </label>
                      <input
                        type="text"
                        value={editingProduct.packaging || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, packaging: e.target.value })}
                        placeholder="e.g. 10 x 10 Alu-Alu Blister Strip"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Formulation Image / Prescription Pad Photo
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editingProduct.image || ''}
                          onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                          placeholder="/images/products/dranac-forte-tc.svg or Cloudinary CDN URL"
                          className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none font-mono"
                        />
                        <label className="cursor-pointer inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 text-xs font-bold px-3.5 py-2 rounded-xl border border-blue-200 hover:bg-blue-100 transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const url = await handleFileUpload(file, 'products');
                                if (url) {
                                  setEditingProduct({ ...editingProduct, image: url });
                                }
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Short Clinical Overview
                    </label>
                    <textarea
                      rows={2}
                      value={editingProduct.shortDesc || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, shortDesc: e.target.value })}
                      placeholder="Brief therapeutic synopsis for doctors and pharmacists..."
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Clinical Indications (One per line)
                    </label>
                    <textarea
                      rows={3}
                      value={
                        Array.isArray(editingProduct.indications)
                          ? editingProduct.indications.join('\n')
                          : editingProduct.indications || ''
                      }
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          indications: e.target.value.split('\n'),
                        })
                      }
                      placeholder="Post-operative edema&#10;Severe dental inflammation&#10;Orthopedic bone fractures"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none font-mono"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Pharmacological Mechanism of Action
                    </label>
                    <textarea
                      rows={2}
                      value={editingProduct.mechanism || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, mechanism: e.target.value })}
                      placeholder="Biological pathway and mode of absorption..."
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Dosage Guidance
                      </label>
                      <input
                        type="text"
                        value={editingProduct.dosageGuidance || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, dosageGuidance: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Storage Guidelines
                      </label>
                      <input
                        type="text"
                        value={editingProduct.storageInstructions || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, storageInstructions: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Toggles */}
                  <div className="flex items-center gap-6 pt-2">
                    <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(editingProduct.featured)}
                        onChange={(e) => setEditingProduct({ ...editingProduct, featured: e.target.checked })}
                        className="rounded text-blue-600"
                      />
                      <span>Featured on Homepage (Max 3 shown)</span>
                    </label>

                    <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(editingProduct.prescriptionRequired)}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, prescriptionRequired: e.target.checked })
                        }
                        className="rounded text-rose-600"
                      />
                      <span>Prescription Required (Rx Only)</span>
                    </label>
                  </div>

                  {/* Dedicated SEO Tags */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 mt-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-900 block">
                      Dedicated Medicine SEO Meta Tags
                    </span>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Custom SEO Title</label>
                      <input
                        type="text"
                        value={editingProduct.seoTitle || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, seoTitle: e.target.value })}
                        placeholder="e.g. Dranac-Forte TC Tablets | DRA PHARMACEUTICAL"
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Custom Meta Description</label>
                      <input
                        type="text"
                        value={editingProduct.seoDescription || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, seoDescription: e.target.value })}
                        placeholder="Targeted description for Google search snippet..."
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Custom Meta Keywords</label>
                      <input
                        type="text"
                        value={editingProduct.seoKeywords || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, seoKeywords: e.target.value })}
                        placeholder="Dranac Forte TC, Trypsin Chymotrypsin, DRA Pharmaceutical..."
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow-xs transition-colors"
                    >
                      <Save className="w-4 h-4" />
                      <span>{isNewProduct ? 'Create Medicine' : 'Save Changes'}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Products List Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                        {p.dosageForm || 'Tablet'}
                      </span>
                      {p.featured && (
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                          Featured on Home
                        </span>
                      )}
                    </div>

                    <h4 className="text-base font-bold text-slate-900">{p.name}</h4>
                    <p className="text-xs font-medium text-slate-600 line-clamp-2">{p.composition}</p>
                    <p className="text-[11px] text-slate-500">
                      <strong>Packaging:</strong> {p.packaging}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/product/${p.slug}`}
                      target="_blank"
                      className="text-xs font-bold text-blue-600 hover:underline inline-flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Live Page</span>
                    </Link>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingProduct(p);
                          setIsNewProduct(false);
                        }}
                        className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-blue-700 transition-colors"
                        title="Edit Formulation"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDeleteProduct(p.slug, p.name)}
                        className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                        title="Delete Formulation"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: GEO-SEO & SEARCH ENGINE WEBMASTER CENTER */}
        {/* ========================================================= */}
        {activeTab === 'seo' && settingsForm && (
          <form onSubmit={handleSaveSettings} className="space-y-8 animate-in fade-in duration-200">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-slate-900">Geo-SEO, Search Engines & Webmaster Center</h3>
                <p className="text-xs text-slate-500">
                  Manage geographical coordinates, ICBM tags, Google verification, schema markup, and preview SERP results.
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow-xs transition-colors self-start sm:self-auto"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save All SEO Settings</span>
              </button>
            </div>

            {/* LIVE GOOGLE SERP PREVIEW CARD */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Search className="w-5 h-5 text-blue-700" />
                <h4 className="text-base font-black text-slate-900">Google Search Live Result Preview (SERP)</h4>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 max-w-2xl font-sans">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center p-0.5">
                    <Image src="/icon.svg" alt="Google Favicon" width={16} height={16} />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-slate-800 block leading-tight">
                      DRA PHARMACEUTICAL
                    </span>
                    <span className="text-[11px] text-slate-500 block leading-tight">
                      {settingsForm.seoSettings?.canonicalUrl || 'https://drapharmaceutical.com'}
                    </span>
                  </div>
                </div>

                <h5 className="text-base sm:text-lg font-medium text-blue-900 hover:underline cursor-pointer leading-snug">
                  {settingsForm.seoSettings?.siteTitle || 'DRA PHARMACEUTICAL | A Division Starzac Formulation'}
                </h5>

                <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                  {settingsForm.seoSettings?.metaDescription ||
                    'DRA PHARMACEUTICAL - Certified pharmaceutical formulation company manufacturing Dranac-Forte TC, Lactaloss-DSF, and D-P. Head Office in Kaushambi & Manufacturing in Zirakpur.'}
                </p>

                <div className="mt-2.5 flex items-center gap-2 text-[10px] text-emerald-700 font-semibold">
                  <span className="bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    WHO-GMP Certified
                  </span>
                  <span className="bg-blue-50 px-2 py-0.5 rounded border border-blue-200 text-blue-800">
                    Stockist: Sandra Pharma
                  </span>
                </div>
              </div>
            </div>

            {/* Global Meta Box */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Globe className="w-5 h-5 text-blue-700" />
                <h4 className="text-base font-black text-slate-900">Website Global Meta Tags & Canonical Domain</h4>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-slate-700">
                      Website Meta Title (Max ~60 chars recommended)
                    </label>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {(settingsForm.seoSettings?.siteTitle || '').length} characters
                    </span>
                  </div>
                  <input
                    type="text"
                    value={settingsForm.seoSettings?.siteTitle || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        seoSettings: { ...settingsForm.seoSettings, siteTitle: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-slate-700">
                      Global Meta Description (Max ~160 chars recommended)
                    </label>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {(settingsForm.seoSettings?.metaDescription || '').length} characters
                    </span>
                  </div>
                  <textarea
                    rows={2}
                    value={settingsForm.seoSettings?.metaDescription || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        seoSettings: { ...settingsForm.seoSettings, metaDescription: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Canonical Site URL
                    </label>
                    <input
                      type="text"
                      value={settingsForm.seoSettings?.canonicalUrl || ''}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          seoSettings: { ...settingsForm.seoSettings, canonicalUrl: e.target.value },
                        })
                      }
                      placeholder="https://drapharmaceutical.com"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Meta Theme Color (Browser top bar)
                    </label>
                    <input
                      type="text"
                      value={settingsForm.seoSettings?.themeColor || '#091e3a'}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          seoSettings: { ...settingsForm.seoSettings, themeColor: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Global Meta Keywords (comma separated)
                  </label>
                  <input
                    type="text"
                    value={settingsForm.seoSettings?.metaKeywords || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        seoSettings: { ...settingsForm.seoSettings, metaKeywords: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* GEO-SEO & LOCAL TARGETING BOX */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <MapPin className="w-5 h-5 text-rose-600" />
                <h4 className="text-base font-black text-slate-900">
                  Geo-SEO & Regional Targeting (Kaushambi & Zirakpur)
                </h4>
              </div>
              <p className="text-xs text-slate-500">
                These tags inform Google, Bing, and local indexers of your physical operating headquarters and manufacturing hub.
              </p>

              {/* Head Office Geo (Kaushambi) */}
              <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-3">
                <span className="text-xs font-bold text-blue-900 uppercase">
                  Primary Location: Head Office (Kaushambi, Uttar Pradesh)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">geo.region code</label>
                    <input
                      type="text"
                      value={settingsForm.seoSettings?.geoRegion || 'IN-UP'}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          seoSettings: { ...settingsForm.seoSettings, geoRegion: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">geo.placename</label>
                    <input
                      type="text"
                      value={settingsForm.seoSettings?.geoPlacename || 'Kaushambi, Uttar Pradesh, India'}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          seoSettings: { ...settingsForm.seoSettings, geoPlacename: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">geo.position (Lat;Long)</label>
                    <input
                      type="text"
                      value={settingsForm.seoSettings?.geoPosition || '25.5312;81.3789'}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          seoSettings: { ...settingsForm.seoSettings, geoPosition: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">ICBM (Lat, Long)</label>
                    <input
                      type="text"
                      value={settingsForm.seoSettings?.icbm || '25.5312, 81.3789'}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          seoSettings: { ...settingsForm.seoSettings, icbm: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Manufacturing Geo (Zirakpur) */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-slate-800 uppercase">
                  Secondary Facility: Manufacturing & Registered Facility (Zirakpur, Punjab)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">geo.region code</label>
                    <input
                      type="text"
                      value={settingsForm.seoSettings?.manufacturingGeoRegion || 'IN-PB'}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          seoSettings: { ...settingsForm.seoSettings, manufacturingGeoRegion: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">geo.placename</label>
                    <input
                      type="text"
                      value={settingsForm.seoSettings?.manufacturingGeoPlacename || 'Zirakpur, SAS Nagar, Punjab, India'}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          seoSettings: { ...settingsForm.seoSettings, manufacturingGeoPlacename: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Coordinates (Lat;Long)</label>
                    <input
                      type="text"
                      value={settingsForm.seoSettings?.manufacturingGeoPosition || '30.6425;76.8173'}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          seoSettings: { ...settingsForm.seoSettings, manufacturingGeoPosition: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">ICBM Coordinates</label>
                    <input
                      type="text"
                      value={settingsForm.seoSettings?.manufacturingIcbm || '30.6425, 76.8173'}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          seoSettings: { ...settingsForm.seoSettings, manufacturingIcbm: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* WEBMASTER VERIFICATION & ANALYTICS */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h4 className="text-base font-black text-slate-900">
                  Search Engine Verification & Google Analytics
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Google Search Console Verification Token
                  </label>
                  <input
                    type="text"
                    value={settingsForm.seoSettings?.googleVerification || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        seoSettings: { ...settingsForm.seoSettings, googleVerification: e.target.value },
                      })
                    }
                    placeholder="e.g. your-google-site-verification-token"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Bing Webmaster Verification Code
                  </label>
                  <input
                    type="text"
                    value={settingsForm.seoSettings?.bingVerification || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        seoSettings: { ...settingsForm.seoSettings, bingVerification: e.target.value },
                      })
                    }
                    placeholder="e.g. msvalidate.01 token"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Google Analytics GA4 Measurement ID
                  </label>
                  <input
                    type="text"
                    value={settingsForm.seoSettings?.googleAnalyticsId || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        seoSettings: { ...settingsForm.seoSettings, googleAnalyticsId: e.target.value },
                      })
                    }
                    placeholder="G-XXXXXXXXXX"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Hero Slider Text Settings */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <h4 className="text-base font-black text-slate-900">Homepage Hero Slider Slides</h4>
              </div>

              <div className="space-y-4">
                {(settingsForm.heroSlides || []).map((slide, idx) => (
                  <div key={slide.id || idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <span className="text-xs font-bold text-blue-900 uppercase">Slide #{idx + 1}</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">Slide Badge</label>
                        <input
                          type="text"
                          value={slide.badge || ''}
                          onChange={(e) => {
                            const newSlides = [...settingsForm.heroSlides];
                            newSlides[idx].badge = e.target.value;
                            setSettingsForm({ ...settingsForm, heroSlides: newSlides });
                          }}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">Slide Title</label>
                        <input
                          type="text"
                          value={slide.title || ''}
                          onChange={(e) => {
                            const newSlides = [...settingsForm.heroSlides];
                            newSlides[idx].title = e.target.value;
                            setSettingsForm({ ...settingsForm, heroSlides: newSlides });
                          }}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Slide Subtitle</label>
                      <input
                        type="text"
                        value={slide.subtitle || ''}
                        onChange={(e) => {
                          const newSlides = [...settingsForm.heroSlides];
                          newSlides[idx].subtitle = e.target.value;
                          setSettingsForm({ ...settingsForm, heroSlides: newSlides });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive FAQs Manager */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-blue-700" />
                  <h4 className="text-base font-black text-slate-900">
                    Frequently Asked Questions (FAQs) & Google Rich Snippets
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={handleAddFaq}
                  className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-800 text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-blue-100"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>

              <div className="space-y-4">
                {(settingsForm.faqs || []).map((faq, fIdx) => (
                  <div key={faq.id || fIdx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-900">Question #{fIdx + 1}</span>
                      <button
                        type="button"
                        onClick={() => handleDeleteFaq(faq.id)}
                        className="text-rose-600 hover:text-rose-800 p-1"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div>
                      <input
                        type="text"
                        value={faq.question}
                        onChange={(e) => {
                          const updated = [...settingsForm.faqs];
                          updated[fIdx].question = e.target.value;
                          setSettingsForm({ ...settingsForm, faqs: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white font-bold"
                      />
                    </div>
                    <div>
                      <textarea
                        rows={2}
                        value={faq.answer}
                        onChange={(e) => {
                          const updated = [...settingsForm.faqs];
                          updated[fIdx].answer = e.target.value;
                          setSettingsForm({ ...settingsForm, faqs: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                      ></textarea>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-right">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-8 py-3 rounded-xl shadow-md transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save All SEO & Content Settings</span>
              </button>
            </div>
          </form>
        )}

        {/* ========================================================= */}
        {/* TAB 5: COMPANY PROFILE, LOGO, ADDRESSES & LEADERSHIP */}
        {/* ========================================================= */}
        {activeTab === 'settings' && settingsForm && (
          <form onSubmit={handleSaveSettings} className="space-y-8 animate-in fade-in duration-200">
            {/* Header / Save Button */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-slate-900">Company Identity, Addresses & Leadership</h3>
                <p className="text-xs text-slate-500">
                  Update corporate branding, logo selection, head office, manufacturing unit, and executive board.
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow-xs transition-colors self-start sm:self-auto"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save All Settings</span>
              </button>
            </div>

            {/* BRAND IDENTITY & LOGO CONFIGURATION */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Sparkles className="w-5 h-5 text-blue-700" />
                <h4 className="text-base font-black text-slate-900">Brand Identity, Logo & Theme Colors</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Company Legal Name
                  </label>
                  <input
                    type="text"
                    value={settingsForm.company?.name || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        company: { ...settingsForm.company, name: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Division Sub-brand (Official Prescription Pad designation)
                  </label>
                  <input
                    type="text"
                    value={settingsForm.company?.division || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        company: { ...settingsForm.company, division: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Doctor Dedication Slogan
                  </label>
                  <input
                    type="text"
                    value={settingsForm.company?.slogan || 'Thank You DOCTOR'}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        company: { ...settingsForm.company, slogan: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Corporate Tagline
                  </label>
                  <input
                    type="text"
                    value={settingsForm.company?.tagline || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        company: { ...settingsForm.company, tagline: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                {/* LOGO SELECTION & LIVE PREVIEW */}
                <div className="sm:col-span-2 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-blue-900 uppercase block">
                        Website Brand Logo Asset
                      </span>
                      <p className="text-[11px] text-slate-500">
                        Choose between ultra-sharp vector SVG presets or enter your custom image path.
                      </p>
                    </div>

                    {/* Logo Preview */}
                    <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200 self-start sm:self-auto">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Live Logo:</span>
                      <div className="w-10 h-10 relative flex items-center justify-center">
                        <Image
                          src={settingsForm.company?.logo || '/images/dp-logo.jpg'}
                          alt="Brand Logo Preview"
                          width={40}
                          height={40}
                          className="object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {[
                      { name: '🌟 Official DP Emblem (/images/dp-logo.jpg)', path: '/images/dp-logo.jpg' },
                      { name: '🛡️ Circular DP Seal (/icon.svg)', path: '/icon.svg' },
                      { name: '✨ Vector SVG Logo', path: '/images/dra-logo.svg' },
                      { name: '⚪ White Vector (/dra-logo-white.svg)', path: '/images/dra-logo-white.svg' },
                    ].map((preset) => (
                      <button
                        key={preset.path}
                        type="button"
                        onClick={() =>
                          setSettingsForm({
                            ...settingsForm,
                            company: { ...settingsForm.company, logo: preset.path },
                          })
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                          settingsForm.company?.logo === preset.path
                            ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>

                  <div className="pt-1">
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Logo Path or Cloudinary CDN URL:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={settingsForm.company?.logo || ''}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            company: { ...settingsForm.company, logo: e.target.value },
                          })
                        }
                        placeholder="/images/dra-logo.svg or Cloudinary URL"
                        className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white font-mono"
                      />
                      <label className="cursor-pointer inline-flex items-center gap-1 bg-blue-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-blue-800 transition-colors">
                        <Upload className="w-3 h-3" />
                        <span>Upload Logo</span>
                        <input
                          type="file"
                          accept="image/*,.svg"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const url = await handleFileUpload(file, 'logo');
                              if (url) {
                                setSettingsForm({
                                  ...settingsForm,
                                  company: { ...settingsForm.company, logo: url },
                                });
                              }
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Head Office Address Box */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Building className="w-5 h-5 text-blue-900" />
                <h4 className="text-base font-black text-slate-900">Head Office Details (Kaushambi)</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Head Office Full Postal Address
                  </label>
                  <input
                    type="text"
                    value={settingsForm.headOffice?.address || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        headOffice: { ...settingsForm.headOffice, address: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Important Landmark
                  </label>
                  <input
                    type="text"
                    value={settingsForm.headOffice?.landmark || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        headOffice: { ...settingsForm.headOffice, landmark: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Head Office Inquiry Phone (Calling & WhatsApp)
                  </label>
                  <input
                    type="text"
                    value={settingsForm.headOffice?.phone || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        headOffice: {
                          ...settingsForm.headOffice,
                          phone: e.target.value,
                          phoneDisplay: `+91 ${e.target.value}`,
                          whatsapp: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Head Office Email
                  </label>
                  <input
                    type="email"
                    value={settingsForm.headOffice?.email || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        headOffice: { ...settingsForm.headOffice, email: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Business Hours
                  </label>
                  <input
                    type="text"
                    value={settingsForm.headOffice?.workingHours || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        headOffice: { ...settingsForm.headOffice, workingHours: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Manufacturing Facility Box */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Factory className="w-5 h-5 text-blue-900" />
                <h4 className="text-base font-black text-slate-900">Manufacturing Unit (Zirakpur, Punjab)</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Manufacturing Postal Address
                  </label>
                  <input
                    type="text"
                    value={settingsForm.manufacturingUnit?.address || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        manufacturingUnit: { ...settingsForm.manufacturingUnit, address: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Unit Contact Number
                  </label>
                  <input
                    type="text"
                    value={settingsForm.manufacturingUnit?.phone || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        manufacturingUnit: {
                          ...settingsForm.manufacturingUnit,
                          phone: e.target.value,
                          phoneDisplay: `+91 ${e.target.value}`,
                        },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Accreditation & Quality Standards
                  </label>
                  <input
                    type="text"
                    value={settingsForm.manufacturingUnit?.accreditation || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        manufacturingUnit: { ...settingsForm.manufacturingUnit, accreditation: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Super Stockist Partner Box */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Award className="w-5 h-5 text-amber-500" />
                <h4 className="text-base font-black text-slate-900">Super Stockist Partner (Sandra Pharma)</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Super Stockist Enterprise Name
                  </label>
                  <input
                    type="text"
                    value={settingsForm.superStockist?.name || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        superStockist: { ...settingsForm.superStockist, name: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Stockist Tagline
                  </label>
                  <input
                    type="text"
                    value={settingsForm.superStockist?.tagline || ''}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        superStockist: { ...settingsForm.superStockist, tagline: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Leadership Box */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <User className="w-5 h-5 text-blue-900" />
                <h4 className="text-base font-black text-slate-900">Executive Leadership Profiles</h4>
              </div>

              {/* Director Details */}
              <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-4">
                <span className="text-xs font-black text-blue-900 uppercase">Director Profile</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Director Full Name</label>
                    <input
                      type="text"
                      value={settingsForm.executives?.director?.name || ''}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          executives: {
                            ...settingsForm.executives,
                            director: { ...settingsForm.executives?.director, name: e.target.value },
                          },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Director Phone</label>
                    <input
                      type="text"
                      value={settingsForm.executives?.director?.phone || ''}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          executives: {
                            ...settingsForm.executives,
                            director: {
                              ...settingsForm.executives?.director,
                              phone: e.target.value,
                              phoneDisplay: `+91 ${e.target.value}`,
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Director Photo URL (or Upload to Cloudinary / Server)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={settingsForm.executives?.director?.image || ''}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            executives: {
                              ...settingsForm.executives,
                              director: { ...settingsForm.executives?.director, image: e.target.value },
                            },
                          })
                        }
                        placeholder="e.g. /images/director.jpg or Cloudinary URL"
                        className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none font-mono"
                      />
                      <label className="cursor-pointer inline-flex items-center gap-1 bg-white text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
                        <Upload className="w-3 h-3 text-blue-600" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const url = await handleFileUpload(file, 'executives');
                              if (url) {
                                setSettingsForm({
                                  ...settingsForm,
                                  executives: {
                                    ...settingsForm.executives,
                                    director: { ...settingsForm.executives?.director, image: url },
                                  },
                                });
                              }
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Director Qualification</label>
                    <input
                      type="text"
                      value={settingsForm.executives?.director?.qualification || ''}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          executives: {
                            ...settingsForm.executives,
                            director: { ...settingsForm.executives?.director, qualification: e.target.value },
                          },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">Director Vision Quote</label>
                    <textarea
                      rows={2}
                      value={settingsForm.executives?.director?.quote || ''}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          executives: {
                            ...settingsForm.executives,
                            director: { ...settingsForm.executives?.director, quote: e.target.value },
                          },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* General Manager Details */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <span className="text-xs font-black text-slate-800 uppercase">General Manager Profile</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Manager Full Name</label>
                    <input
                      type="text"
                      value={settingsForm.executives?.manager?.name || ''}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          executives: {
                            ...settingsForm.executives,
                            manager: { ...settingsForm.executives?.manager, name: e.target.value },
                          },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Manager Phone</label>
                    <input
                      type="text"
                      value={settingsForm.executives?.manager?.phone || ''}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          executives: {
                            ...settingsForm.executives,
                            manager: {
                              ...settingsForm.executives?.manager,
                              phone: e.target.value,
                              phoneDisplay: `+91 ${e.target.value}`,
                            },
                          },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Manager Photo URL (or Upload to Cloudinary / Server)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={settingsForm.executives?.manager?.image || ''}
                        onChange={(e) =>
                          setSettingsForm({
                            ...settingsForm,
                            executives: {
                              ...settingsForm.executives,
                              manager: { ...settingsForm.executives?.manager, image: e.target.value },
                            },
                          })
                        }
                        placeholder="e.g. /images/manager.jpg or Cloudinary URL"
                        className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none font-mono"
                      />
                      <label className="cursor-pointer inline-flex items-center gap-1 bg-white text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
                        <Upload className="w-3 h-3 text-blue-600" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const url = await handleFileUpload(file, 'executives');
                              if (url) {
                                setSettingsForm({
                                  ...settingsForm,
                                  executives: {
                                    ...settingsForm.executives,
                                    manager: { ...settingsForm.executives?.manager, image: url },
                                  },
                                });
                              }
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Manager Qualification</label>
                    <input
                      type="text"
                      value={settingsForm.executives?.manager?.qualification || ''}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          executives: {
                            ...settingsForm.executives,
                            manager: { ...settingsForm.executives?.manager, qualification: e.target.value },
                          },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">Manager Supply Message</label>
                    <textarea
                      rows={2}
                      value={settingsForm.executives?.manager?.quote || ''}
                      onChange={(e) =>
                        setSettingsForm({
                          ...settingsForm,
                          executives: {
                            ...settingsForm.executives,
                            manager: { ...settingsForm.executives?.manager, quote: e.target.value },
                          },
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            {/* DATABASE BACKUP & RESTORE UTILITY */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Download className="w-5 h-5 text-emerald-600" />
                <h4 className="text-base font-black text-slate-900">Database Backup & Disaster Recovery</h4>
              </div>
              <p className="text-xs text-slate-500">
                Instantly download a complete snapshot of all products, leads, geo settings, and content, or restore from a previous backup JSON.
              </p>

              <div className="flex items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={handleBackupDownload}
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Backup JSON</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  <span>Restore Database from File</span>
                </button>
              </div>
            </div>

            <div className="text-right">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-8 py-3 rounded-xl shadow-md transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save All Settings</span>
              </button>
            </div>
          </form>
        )}
      </main>
      </div>
    </div>
  );
}
