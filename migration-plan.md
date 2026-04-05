# Migration Plan: medsci.dusit.ac.th WordPress → New React Site

## Overview

This document describes the plan for migrating the Medical Science program website from WordPress to the new React-based site hosted on Replit.

---

## 1. Content Inventory (WordPress → New Site Mapping)

| WordPress Section | New URL | Notes |
|---|---|---|
| Home (/) | / | Rebuilt with hero, highlights, news, CTA |
| About / เกี่ยวกับ | /about | Needs manual content copy from WP |
| ข่าวสาร / Blog | /news | Needs manual extraction of all posts |
| หลักสูตร / Curriculum | /curriculum | Needs TQF2/มคอ.2 data |
| การรับสมัคร / Admissions | /admissions | Needs current year data |
| บุคลากร / Faculty | /faculty | Needs name, photo, bio, email |
| วิจัย / Research | /research | Needs publications list |
| กิจกรรม / Gallery | /gallery | Needs photo upload |
| บริการ / Student Services | /student-services | Links to existing university systems |
| เอกสาร / Documents | /documents | Needs PDF uploads |
| ติดต่อ / Contact | /contact | Verify phone/email are correct |

---

## 2. Content That Requires Manual Extraction from WordPress

The following content must be manually copied or exported from the old WordPress site before launch:

### HIGH PRIORITY (required before launch)
- [ ] **About page text** – Program history, philosophy, vision, mission
- [ ] **Faculty list** – Names (Thai/English), titles, positions, expertise, photos, emails
- [ ] **Curriculum details** – Full TQF2 / มคอ.2 course list by year
- [ ] **Admission info** – Current tuition fees, requirements, contact extension numbers
- [ ] **Contact details** – Exact phone extension, office location, map embed code

### MEDIUM PRIORITY (can be done post-launch)
- [ ] **News/Blog posts** – All published posts with dates and categories
- [ ] **Research publications** – Full bibliography in APA format
- [ ] **Gallery photos** – All activity photos organized by album
- [ ] **Documents/Forms** – All downloadable PDFs with correct filenames

### LOW PRIORITY (nice to have)
- [ ] **Scholarships details** – Types and amounts available
- [ ] **Alumni stories** – If WordPress had any
- [ ] **Partner logos** – Hospital/lab affiliation logos

---

## 3. URL Redirect Mapping Plan

WordPress typically uses URLs like:
- `/?page_id=XXX` → 301 redirect to corresponding new URL
- `/category/news/` → /news
- `/YYYY/MM/DD/post-title/` → /news (or individual article page if built)

See `redirect-map.csv` for the full redirect specification.

---

## 4. WordPress Export Steps

1. Log into WordPress admin at the old site
2. Go to Tools → Export → All Content
3. Download the XML export file
4. Extract content from XML for:
   - Pages (title, content, slug)
   - Posts (title, content, date, categories, tags)
   - Media (download all images for gallery)
5. Use the extracted data to populate the new site's content

### WordPress Plugin Recommendations
- **Yoast SEO** – Export SEO meta descriptions for each page
- **WP All Export** – Export posts/pages to CSV for easier content mapping

---

## 5. SEO Preservation Strategy

### What is preserved in new site:
- Semantic HTML structure with proper heading hierarchy (h1 → h2 → h3)
- Title tags and meta descriptions (update `index.html` per-page via React Helmet if needed)
- Open Graph tags for social sharing
- Canonical URLs
- Schema.org structured data (CollegeOrUniversity)
- Sitemap.xml at /sitemap.xml
- Robots.txt at /robots.txt
- Clean URL structure matching WordPress permalinks where possible

### Recommended: Add React Helmet for per-page SEO
Install `react-helmet-async` to allow individual pages to set their own `<title>` and `<meta>` tags:

```bash
pnpm --filter @workspace/medsci-website add react-helmet-async
```

Then wrap each page component with `<Helmet>` tags for page-specific SEO.

---

## 6. Content Model (How Non-Technical Staff Can Edit)

The site is structured so that content can be updated by editing simple data arrays at the top of each page component:

### How to update News
Edit `artifacts/medsci-website/src/pages/NewsPage.tsx`
Find the `newsItems` array and add/edit entries.

### How to update Faculty
Edit `artifacts/medsci-website/src/pages/FacultyPage.tsx`
Find the `faculty` array and update entries.

### How to update Documents
Edit `artifacts/medsci-website/src/pages/DocumentsPage.tsx`
Find the `documentCategories` array and add document entries.
Upload PDF files to the `public/` folder.

### Future improvement
Consider migrating content to JSON files for even easier editing:
- `content/news.json`
- `content/faculty.json`
- `content/documents.json`

These can be imported by the React components.

---

## 7. DNS & Domain Migration

See `launch-checklist.md` for the complete domain cutover plan.

**Critical warning:** Do NOT change DNS records without first auditing ALL existing DNS records, especially MX records for email. Changing nameservers or A records incorrectly can break email for the entire dusit.ac.th domain.
