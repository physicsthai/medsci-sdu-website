# Rollback Checklist: If DNS/Domain Cutover Fails

## When to Rollback

Initiate rollback if any of these occur after DNS cutover:
- New site returns errors (500, 502, 503) for more than 15 minutes
- HTTPS certificate fails and site shows security warning
- Email stops working (cannot send/receive at dusit.ac.th addresses)
- Site is completely unreachable after 2 hours of propagation time
- Critical content is missing or broken and cannot be fixed quickly

---

## Rollback Steps

### Step 1: Assess the Problem (5 minutes)
- [ ] Identify the exact error (HTTP error code, DNS error, SSL error, etc.)
- [ ] Check if it's a DNS propagation issue (may resolve in 10-60 min)
- [ ] Determine if it's fixable quickly or requires rollback

### Step 2: Initiate DNS Rollback

#### If using Cloudflare:
1. [ ] Log into Cloudflare immediately
2. [ ] Find the DNS record you changed (the CNAME pointing to Replit)
3. [ ] Restore the original A record pointing to the old WordPress server
4. [ ] Delete the CNAME pointing to Replit
5. [ ] All other records (MX, TXT, SPF, DKIM) should still be intact

#### If using university IT:
1. [ ] Contact university IT emergency line immediately
2. [ ] Request reversion to previous DNS configuration
3. [ ] Provide them with the original DNS record values you noted before cutover

### Step 3: Verify Rollback
- [ ] Wait 15-30 minutes for DNS to propagate back
- [ ] Check: https://dnschecker.org/#A/medsci.dusit.ac.th
- [ ] Verify old WordPress site loads at https://medsci.dusit.ac.th
- [ ] Verify email works: send/receive test email
- [ ] Communicate status to team

### Step 4: Post-Rollback Actions
- [ ] Document what went wrong and why
- [ ] Fix the identified issue on the Replit site
- [ ] Schedule a new cutover attempt after fixes are confirmed
- [ ] Keep DNS TTL at 300s until next attempt

---

## Emergency Contacts

| Role | Contact | Notes |
|---|---|---|
| University IT | TODO: Add phone number | For DNS/server issues |
| Cloudflare Support | https://support.cloudflare.com | If using Cloudflare |
| Replit Support | https://replit.com/support | For deployment issues |
| Site Admin | TODO: Add contact | Primary person responsible |

---

## Important: What NOT to Rollback

**Do NOT change these DNS records during rollback:**
- MX records (email routing)
- TXT records for SPF, DKIM, DMARC
- NS (nameserver) records
- CNAME records for other subdomains unrelated to the website

Only revert the A/CNAME record that was changed for the website itself.

---

## Notes

- Because TTL was lowered to 300s before cutover, DNS rollback should propagate within 5-10 minutes
- If Cloudflare proxy (orange cloud) was enabled, try disabling it first (grey cloud/DNS-only mode)
- The old WordPress site should remain running until at least 30 days after successful migration
- Keep a copy of all exported WordPress content for at least 90 days
