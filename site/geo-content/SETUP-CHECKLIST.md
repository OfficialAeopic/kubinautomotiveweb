# Kubin Automotive: GEO setup checklist (human steps)

The v2 site is `/geo-blog`-ready on the `redesign-v2` branch. These steps only apply once Sam approves the redesign and it goes live.

- [ ] Sam approves the staging redesign and the two draft posts.
- [ ] Before cutover: set `NEXT_PUBLIC_DEPLOY_ENV=production` on the Production environment only (this turns indexing on). Do NOT set `SITE_PASSWORD` on Production.
- [ ] Before cutover: connect the service request form on `/contact` (it sends nothing today) and port `/offer` (the counter QR page) from the current live site.
- [ ] Google Search Console: verify kubinautomotive.com and submit `https://www.kubinautomotive.com/sitemap.xml`.
- [ ] Bing Webmaster Tools: import from Google Search Console and submit the sitemap (this gates ChatGPT search).
- [ ] Request indexing for `/`, `/services`, `/service-area`, `/blog` and the two posts.
- [ ] Confirm with Kolton before adding any city beyond Bryan and College Station to `geo-content/backlog.json`.
- [ ] Then run `/geo-blog bryan` for the pilot batch.
