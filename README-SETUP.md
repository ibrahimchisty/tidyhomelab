# TidyHomeLab — Step-by-Step Launch Setup Guide (Tanglish + English)

Idhu oru **100% static, zero-build** website (`HTML + CSS + JS`). Coding theriyanum nu avasiyam illa — just indha 4 simple steps follow pannunga!

---

## Step 1: Website-ai FREE-ah Live Pannunga (5 mins)
Indha entire `tidyhomelab/` folder-ai upload panna indha 2 easy free options use pannalam:

- **Option A — Netlify Drop (Easiest!):**
  1. Go to `https://app.netlify.com/drop` (free account)
  2. `tidyhomelab` folder-ai drag & drop pannunga.
  3. 30 seconds-la ungalukku free live HTTPS link kidaikkum (e.g., `https://tidyhomelab.netlify.app`).
- **Option B — Cloudflare Pages / GitHub Pages (Also ₹0 free!)**
- **Pro Tip (later):** Once first few sales vandhadhum, ₹800–₹1,000/yr oru `tidyhomelab.com` domain vaangi connect pannunga — extra trust & SEO!

---

## Step 2: Amazon.com US Associates Account Apply Pannunga (10 mins)
**Website LIVE aana aprom dhaan apply pannunga!**
1. Go to `https://affiliate-program.amazon.com/`
2. Sign up using your live website URL (e.g. `https://tidyhomelab.netlify.app` or `https://tidyhomelab.com`).
3. Category: **Home & Kitchen / Blog & Editorial**.
4. You will get your US tracking tag (ends with `-20`, e.g. `tidyhomelab-20`).
5. **Tax interview (Indian citizens):** Select **Non-US person → W-8BEN** inside Associates Central.
6. **180-day goal:** Get **3 qualifying US sales** within 180 days so Amazon reviews and permanently approves your US account.

---

## Step 3: Unga Real Amazon US Tag & SiteStripe Links Add Pannunga (2 mins!)
1. Open **`data/config.js`**:
   - Replace `"YOUR-US-TAG-20"` with your actual Amazon.com tracking ID.
   - Replace `contactEmail` with your real email address.
   - Replace `siteUrl` with your live website URL.
2. Open **`data/products.js`**:
   - For each product, find the best-reviewed matching item on **Amazon.com**, copy your **SiteStripe Text Link**, and paste it into `amazonUrl`.
3. Re-upload the updated `tidyhomelab` folder to Netlify / Cloudflare Pages!

*(Tip: Do NOT write hardcoded exact dollar prices like `$19.99` on the site — keep general tiers like `"Typically under $25"` so you stay 100% policy safe with zero maintenance.)*

---

## Step 4: Pinterest Auto-Schedule (Weekly 15 mins!)
1. Create a **free Pinterest Business Account** named `TidyHomeLab`.
2. Verify/claim your live website URL in Pinterest settings.
3. Open **`pinterest-launch-pack.md`** — **15 ready Pins** already written!
4. Use Canva free `1000 × 1500` template + photos from `assets/` folder.
5. Schedule **1–2 Pins/day** using Pinterest's free scheduler pointing to your guide URLs.

---

## Next Milestone: Full Automation!
- Once you hit **10 qualifying US sales in 30 days**, Amazon **Creators API** unlocks inside `Tools → Creators API` in Associates Central — then you can connect automated product fetching!
