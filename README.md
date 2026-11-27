# 🏥 DRA PHARMACEUTICAL (A Division Starzac Formulation)
### Enterprise-Grade Production Pharmaceutical Platform & Live CMS

A high-performance corporate website and administration engine engineered with **Next.js 14**, **React 18**, and **Tailwind CSS**. Built to international pharmaceutical standards (WHO-GMP, Schedule M, ISO 9001:2015), featuring complete **Geo-SEO**, **Schema.org Structured Data**, a vector **SVG brand identity**, and a **Production Control Portal** with CSV CRM export.

---

## 🌟 Key Production Upgrades & Features

### 1. 🎨 Theme-Matched Vector Logo & Brand Identity
- **Ultra-Sharp Vector SVG Mark** (`/public/images/dra-logo.svg`):
  - Shield emblem with gold trim (`#f59e0b`), clinical sapphire core (`#0284c7`), and royal navy depth (`#091e3a`).
  - Monogram **DP** (DRA Pharmaceutical) with interwoven caduceus / DNA leaf motif.
  - Crisp typography: **DRA PHARMACEUTICAL** + Official Subscript: **A DIVISION STARZAC FORMULATION** in ruby-crimson (`#e11d48`).
- **Circular Web App Icon & Favicon** (`/public/icon.svg` & `manifest.webmanifest`).
- **Dark Mode Friendly Vector** (`/public/images/dra-logo-white.svg`).
- **1-Click Logo Preset Switcher** inside the Admin Panel.

---

### 2. 🌍 Advanced Geo-SEO & Technical Search Engine Optimization
- **Geographic Targeting Meta Tags**:
  - `geo.region`: `IN-UP` (Primary Corporate Head Office: Kaushambi, Uttar Pradesh)
  - `geo.placename`: `Kaushambi, Uttar Pradesh, India`
  - `geo.position`: `25.5312;81.3789`
  - `ICBM`: `25.5312, 81.3789`
  - Secondary manufacturing unit presence: `IN-PB` (Zirakpur, SAS Nagar, Punjab) with coordinates `30.6425;76.8173`.
- **Dynamic XML Sitemap** (`/sitemap.xml`): Automatically maps all static and dynamic medicine routes with priority and change frequencies.
- **Search Engine Crawler Directives** (`/robots.txt`): Grants indexing to legitimate bots (`Googlebot`, `bingbot`) while shielding `/admin` and `/api/*`.
- **Schema.org Structured Data (JSON-LD)**:
  - `MedicalBusiness` & `Corporation` & `Pharmacy` entity graph.
  - `Drug` & `MedicalTherapy` schema on each individual `/product/:slug` page with activeIngredient, dosageForm, prescriptionStatus, and indications.
  - `BreadcrumbList` schema for SERP breadcrumb navigation.
  - `FAQPage` schema on the homepage for Google Rich Question-Answer Snippets.
- **Search Console & Analytics Integration**:
  - Editable `google-site-verification` token from the Admin Panel.
  - Editable `msvalidate.01` (Bing Webmaster) token.
  - Google Analytics GA4 Measurement ID (`G-XXXXXXXXXX`).

---

### 3. 🛡️ Comprehensive Production Admin Panel (`/admin`)
- **Default Master PIN**: `dra2026` (also accepts `admin123` / `dra@123`).
- **Dashboard Overview**: Real-time stats (Total Formulations, Leads, Geo-SEO Status, Super Stockist sync).
- **Inquiries & Leads CRM**:
  - **1-Click "Export to CSV"**: Download spreadsheet of all inquiries (doctor name, phone, email, city, medicine, message, date).
  - **Live Search & Status Filter** (`All`, `New`, `Contacted`, `Closed`).
  - **Direct Actions**: 1-click WhatsApp (`wa.me`), Direct Call (`tel:`), and Direct Email (`mailto:`).
- **Medicine Formulations Manager**:
  - Full CRUD for formulations.
  - Manage composition, indications, mechanism, dosage guidance, packaging, prescription flag, and featured status.
  - **Dedicated Medicine SEO**: Custom Meta Title, Meta Description, Meta Keywords.
  - **Live Preview**: 1-click button to view the public `/product/:slug` page.
- **Geo-SEO & Webmaster Center**:
  - Manage global meta tags, canonical URL, and coordinates for Kaushambi and Zirakpur.
  - **Live Google Search Snippet Preview**: Real-time card showing how your site appears in Google SERP with character counters!
  - **Hero Slider Editor**: Live editing of banners, badges, headlines, and action buttons.
  - **FAQs Manager**: Add, edit, or delete collapsible FAQs that feed directly into Google FAQPage schema.
- **Corporate Info & Dual Locations**:
  - Head Office: Ashok Nagar, Manjhanpur, Kaushambi (In front of Naveen Mandi).
  - Manufacturing Facility: Wadhawa Nagar, SCF-2, Dhakoli, Zirakpur, Punjab.
  - Super Stockist: Sandra Pharma.
  - Executive Leadership: Director Sharvan Singh & General Manager Kuvar Singh (with opposite card layouts and adaptive executive monogram badges).
- **Database Backup & Disaster Recovery**:
  - 1-Click **Download Backup JSON**.
  - 1-Click **Restore Database from File**.

---

### 5. 🍃 MongoDB & ☁️ Cloudinary Production Integration
- **Dual-Mode Resilient Database (`lib/mongodb.js` & `lib/db.js`)**:
  - **MongoDB Atlas Mode**: Jab aap `.env` me `MONGODB_URI=mongodb+srv://...` provide karte hain, Next.js automatically MongoDB cloud cluster ke sath sync ho jata hai.
  - **Zero-Dependency Local Fallback Mode**: Agar `MONGODB_URI` set nahi hai, website bina kisi rukawat ke fast persistent local database (`data/db.json`) par seamlessly run karti hai.
- **Cloudinary Image CDN & Local Uploads (`lib/cloudinary.js` & `/api/upload`)**:
  - **Cloudinary Mode**: Jab `.env` me `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, aur `CLOUDINARY_API_SECRET` set hote hain, har medicine photo, director profile picture, aur logo directly Cloudinary global CDN par upload hota hai.
  - **Local Uploads Fallback**: Agar Cloudinary credentials nahi hain, images directly `/public/uploads/` me secure storage ke sath save hoti hain.
- **Admin Dashboard Integration**:
  - Admin Panel me live **Cloud Infrastructure & Storage Health widget** jo MongoDB aur Cloudinary ka live connection status report karta hai.
  - Direct 1-Click image upload buttons for Formulations, Director, General Manager, aur Brand Logo.

---

### 6. 🏢 Verified Corporate Directory

1. **Head Office (Kaushambi)**:
   - **Address**: Ashok Nagar, Manjhanpur, Kaushambi, Uttar Pradesh - 212207
   - **Landmark**: In front of Naveen Mandi, Ashok Nagar
   - **Inquiry Helpline**: `8858576367` (+91 88585 76367)
   - **Email**: contact@drapharmaceutical.com

2. **Manufacturing & Registered Facility (Punjab)**:
   - **Address**: Wadhawa Nagar, SCF-2 First Floor, Near Hotel Sangam, Dhakoli, Zirakpur, SAS Nagar, Punjab - 140603
   - **Contact**: `+91-9452576367`
   - **Accreditations**: WHO-GMP Compliant & ISO 9001:2015 Certified

3. **Executive Leadership**:
   - **Director**: **Sharvan Singh** — Phone: `9452576367` (+91 94525 76367)
   - **General Manager**: **Kuvar Singh** — Phone: `8400204550` (+91 84002 04550)

4. **Super Stockist & Clinical Dedication**:
   - **Our Super Stockist**: **Sandra Pharma**
   - **Clinical Dedication**: *Thank You DOCTOR 🩺*

---

## 💊 Flagship Formulations

1. **Dranac-Forte TC Tablets**
   - **Composition**: Trypsin Chymotrypsin 50,000 AU + Paracetamol 325 mg + Aceclofenac 100 mg
   - **Category**: Pain Management & Anti-Inflammatory (Alu-Alu Strip)
   - **URL**: `/product/dranac-forte-tc-tablets`

2. **Lactaloss-DSF Syrup**
   - **Composition**: Lactulose 10gm / 15ml Syrup (Sugar-Free Oral Solution)
   - **Category**: Gastroenterology & Hepatic Care (100ml / 200ml PET Bottle)
   - **URL**: `/product/lactaloss-dsf-syrup`

3. **D-P Tablets**
   - **Composition**: Diclofenac Sodium 50mg + Paracetamol 325mg Tablets
   - **Category**: Analgesics & Antipyretics (10 x 10 Blister Pack)
   - **URL**: `/product/d-p-tablets`

---

## 🚀 How to Run in Production

```bash
# Navigate to directory
cd "e:\New folder (2)\skills\dra-pharmaceutical"

# Start production server
npm start
# Or
node server.js
```

- **Live Website**: [http://localhost:3000](http://localhost:3000)
- **Admin Control Portal**: [http://localhost:3000/admin](http://localhost:3000/admin) (PIN: `dra2026`)
- **XML Sitemap**: [http://localhost:3000/sitemap.xml](http://localhost:3000/sitemap.xml)
- **Robots.txt**: [http://localhost:3000/robots.txt](http://localhost:3000/robots.txt)
