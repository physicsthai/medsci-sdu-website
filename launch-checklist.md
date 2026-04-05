# Launch Checklist: medsci.dusit.ac.th Domain Cutover

## Pre-Launch Checklist (Complete BEFORE changing DNS)

### Phase 1: Content & Site Verification (on Replit preview URL)

- [ ] All pages load without errors
- [ ] Mobile responsive layout is correct on phone/tablet
- [ ] All navigation links work correctly
- [ ] Contact form submits and shows success message
- [ ] All "TODO" placeholder markers have been replaced with real content
- [ ] Faculty names, photos, emails are accurate
- [ ] Curriculum data matches official TQF2 document
- [ ] Admissions info matches current academic year
- [ ] Downloadable documents are all uploaded and links work
- [ ] News content has been migrated from WordPress
- [ ] Gallery photos have been uploaded
- [ ] Sitemap.xml accessible at {preview-url}/sitemap.xml
- [ ] Robots.txt accessible at {preview-url}/robots.txt
- [ ] Favicon displays in browser tab
- [ ] Page loads quickly (test in Chrome DevTools → Lighthouse)

### Phase 2: Deploy to Replit Production

- [ ] Click "Publish" / "Deploy" in Replit
- [ ] Wait for deployment to complete
- [ ] Verify site works on the temporary .replit.app URL
- [ ] Test all pages on the temporary URL
- [ ] Test contact form on the temporary URL
- [ ] Check browser console for errors (Chrome DevTools → Console)

### Phase 3: DNS Audit BEFORE Cutover

**⚠️ CRITICAL WARNING:** Do not change DNS records without completing this audit.

- [ ] **Export current DNS records** from your current DNS provider (Cloudflare or registrar)
- [ ] Catalog ALL existing records:
  - [ ] A records (site IPs)
  - [ ] CNAME records
  - [ ] MX records (email – DO NOT delete these)
  - [ ] TXT records (SPF, DKIM, DMARC for email, Google verification, etc.)
  - [ ] NS records (nameservers)
  - [ ] AAAA records (IPv6)
- [ ] Confirm which DNS records are for email (MX, SPF, DKIM, DMARC)
  - Typically MX record points to Google Workspace, Microsoft 365, or university mail server
  - SPF record in TXT: `v=spf1 ...`
  - DKIM record in TXT: `mail._domainkey...`
  - DMARC record in TXT: `_dmarc.medsci.dusit.ac.th`
- [ ] Identify which server currently hosts medsci.dusit.ac.th (get current A record IP)
- [ ] Confirm DNS is managed through: [ ] Cloudflare [ ] University IT [ ] Other: ______
- [ ] Lower DNS TTL to 300 seconds (5 minutes) at least 24-48 hours before cutover
  - This reduces propagation delay during the actual cutover
  - Remember to restore TTL to 3600 after migration is stable

### Phase 4: Domain Cutover (DNS Change Day)

**⚠️ Do this during low-traffic hours (e.g., 2am–4am Thailand time)**

- [ ] Confirm current site backup exists (WordPress backup)
- [ ] Team notified of maintenance window
- [ ] Have rollback plan ready (see rollback-checklist.md)

#### If using Cloudflare:
1. [ ] Log into Cloudflare account
2. [ ] Go to your zone for medsci.dusit.ac.th (or parent dusit.ac.th domain)
3. [ ] Note all current DNS records BEFORE changing anything
4. [ ] Add Replit's required CNAME record:
   - Type: CNAME
   - Name: medsci (or @)
   - Target: [your-app].replit.app (get exact value from Replit → Settings → Custom Domains)
   - Proxy status: Set to "DNS only" (grey cloud) initially for testing, then enable Cloudflare proxy (orange cloud) if desired
5. [ ] Remove the old A record for medsci.dusit.ac.th ONLY (do NOT touch other records)
6. [ ] Verify MX records are untouched
7. [ ] Verify TXT records (SPF, DKIM, DMARC) are untouched

#### If using university IT / registrar:
1. [ ] Contact university IT department
2. [ ] Request DNS change:
   - Add CNAME: medsci.dusit.ac.th → [your-app].replit.app
   - OR update A record to Replit's IP (if CNAME not supported at root)
3. [ ] Confirm they will NOT change email-related records

#### In Replit:
- [ ] Go to Replit → Your Deployment → Settings → Custom Domain
- [ ] Add domain: medsci.dusit.ac.th
- [ ] Follow Replit's verification instructions
- [ ] Wait for Replit to provision SSL certificate

### Phase 5: Post-Cutover Verification

- [ ] Wait 15-60 minutes for DNS propagation
- [ ] Check propagation at: https://dnschecker.org/#CNAME/medsci.dusit.ac.th
- [ ] Verify https://medsci.dusit.ac.th loads correctly
- [ ] Verify HTTPS padlock shows (SSL certificate working)
- [ ] Verify http:// redirects to https://
- [ ] Check all pages:
  - [ ] / (homepage)
  - [ ] /about
  - [ ] /curriculum
  - [ ] /admissions
  - [ ] /news
  - [ ] /faculty
  - [ ] /research
  - [ ] /gallery
  - [ ] /student-services
  - [ ] /documents
  - [ ] /contact
- [ ] Test contact form on live domain
- [ ] Test email works: send test email FROM medsci@dusit.ac.th
- [ ] Test email works: send test email TO medsci@dusit.ac.th
- [ ] Verify old WordPress URLs redirect properly (test 3-5 old URLs)
- [ ] Submit updated sitemap to Google Search Console
- [ ] Run Google Search Console → URL Inspection on key pages
- [ ] Check Lighthouse score on live domain

---

## Go-Live Sequence Summary

```
T-48h: Lower DNS TTL to 300s
T-24h: Final content check on Replit preview URL
T-2h:  Team standby, backup confirmed
T-0:   DNS cutover (add CNAME to Replit, add custom domain in Replit)
T+1h:  Verify propagation, HTTPS, all pages
T+4h:  Monitor for any issues
T+24h: Confirm email still works, restore DNS TTL to 3600s
T+7d:  Monitor Google Search Console for crawl errors
```

---

## Post-Launch Monitoring

- [ ] Monitor Google Search Console for crawl errors (7-14 days)
- [ ] Monitor analytics for unexpected traffic drops
- [ ] Check for 404 errors in server logs
- [ ] Verify Google re-indexes key pages within 2-4 weeks
- [ ] Update Google Business profile URL if applicable
- [ ] Notify internal stakeholders that migration is complete
- [ ] Update any internal links from old WordPress URL to new URL
