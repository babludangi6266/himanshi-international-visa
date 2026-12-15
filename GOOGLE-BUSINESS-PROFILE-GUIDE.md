# Google Business Profile & Local SEO Guide — Himanshi International

This guide walks you through creating, verifying, and optimizing a **Google Business Profile (GBP)** for **Himanshi International** so local clients searching on Google Search and Google Maps in Soyat Kalan, Agar Malwa, and Madhya Pradesh find your office easily.

> **Important SEO Rule (NAP Consistency):** Keep your **Name, Address, and Phone** identical across your website (`src/config/site.js`), Google Business Profile, WhatsApp Business, and social directories.

---

## 1. Exact Details to Use (Copy-Paste Ready)

| Field | Exact Value |
|---|---|
| **Business Name** | `Himanshi International` |
| **Owner / Contact Person** | `Hemraj Dangi` |
| **Primary Category** | `Visa Consultant` |
| **Secondary Categories** | `Educational Consultant`, `Immigration Consultant`, `Travel Agency` |
| **Street Address** | `Ward No. 05, Bus Stand, 467/2, in front of Balaji Mandir` |
| **City / Town** | `Soyat Kalan` |
| **State** | `Madhya Pradesh` |
| **PIN Code** | `465449` |
| **Country** | `India` |
| **Map Coordinates** | `24.1888765, 76.1727969` ([Google Maps Pin](https://maps.app.goo.gl/bX6SzyqXYs19ELtR8)) |
| **Phone / WhatsApp** | `+91 90392 97847` |
| **Email** | `himanshi.international96@gmail.com` |
| **Opening Hours** | `Monday – Saturday: 10:00 AM – 6:00 PM` (Sunday: Closed) |
| **Website** | Your live domain (update `site.url` in `src/config/site.js` to match your live URL) |

---

## 2. Step-by-Step: Create Your Google Business Profile

1. **Sign in with your business Google account**
   - Open [https://business.google.com/](https://business.google.com/) in Chrome.
   - Sign in using **`himanshi.international96@gmail.com`** so ownership stays on your official email.
   - Click **Manage now** (or **Add your business to Google**).

2. **Enter Business Name & Category**
   - **Business name:** `Himanshi International` (do not stuff extra keywords like `"Best Visa Agent"` into the name — Google suspends keyword-stuffed names).
   - **Business category:** Select **`Visa Consultant`**.

3. **Add Your Physical Office Location**
   - When asked *"Do you want to add a location customers can visit?"*, select **Yes**.
   - Enter:
     - **Country/Region:** `India`
     - **Street address:** `Ward No. 05, Bus Stand, 467/2, in front of Balaji Mandir`
     - **City:** `Soyat Kalan`
     - **PIN code:** `465449`
     - **State:** `Madhya Pradesh`
   - If asked to drag the map pin, place it directly at **`24.1888765, 76.1727969`** (in front of Balaji Mandir, Bus Stand, Soyat Kalan).

4. **Set Service Areas (Optional but Helpful)**
   - When asked *"Do you provide deliveries or home and office visits?"*, choose **Yes** if you also serve nearby cities remotely/by appointment, and add:
     - `Soyat Kalan, Madhya Pradesh`
     - `Susner, Madhya Pradesh`
     - `Agar Malwa, Madhya Pradesh`
     - `Jhalawar, Rajasthan`
     - `Madhya Pradesh, India`

5. **Add Contact Information & Website**
   - **Phone number:** `+91 90392 97847`
   - **Website:** Enter your deployed live website URL (make sure `site.url` in `src/config/site.js` matches this exact URL — e.g. `https://www.himanshiinternational.com` or your live `*.workers.dev` / custom domain).

---

## 3. Verify Your Business Profile

Google usually requires **Video Verification** (and occasionally Phone/SMS or Postcard) before your profile goes live on Search & Maps.

### Tips to Pass Video Verification on the First Try
Record **one continuous, unedited video** (around 1–2 minutes, no cuts) in good daylight showing all three things:
1. **Location proof outside:** Start outside near Bus Stand / Balaji Mandir showing the road, building exterior, and surrounding shops/landmark.
2. **Business name signage:** Clearly show your printed signboard/banner reading **`Himanshi International`** (and address `467/2` if visible).
3. **Proof of management inside:** Unlock the office door with your key, walk inside, and show your workspace (desk, laptop, passport/visa checklists, visiting cards, or official letterhead).

> **Tip:** Avoid shaky camera movement, speak briefly or keep signage steady for 3–4 seconds so Google reviewers can read every letter clearly. Verification usually completes within 3–5 business days.

---

## 4. Optimize Your Profile After Verification

Once verified, complete every section in your Google Business Profile dashboard to rank higher in local **"visa consultant near me"** searches:

1. **Add Secondary Categories**
   - Edit Profile -> Business category -> Add: `Educational Consultant`, `Immigration Consultant`, `Travel Agency`.

2. **Add Business Description (750 characters max)**
   > Himanshi International is a trusted visa consultancy in Soyat Kalan, Madhya Pradesh, led by Hemraj Dangi. We assist students, skilled workers, families, business travelers, and tourists with clear eligibility checks, careful document preparation, offer/scholarship guidance, and interview preparation for Canada, USA, UK, Australia, Germany, Japan, Italy, New Zealand, UAE, and Singapore. We explain our fees clearly before you begin and handle every file with personal care from first call to final decision.

3. **Add All 6 Core Services** (matching `/visas/` on your website)
   - `Student Visa Guidance` — Course & country shortlisting, SOP review, financial docs, and interview prep.
   - `Work Visa Assistance` — Occupation eligibility checks, employer paperwork, and complete filing.
   - `Tourist & Visitor Visa` — Travel itinerary, financial proof, and strong home-tie documentation.
   - `Business Visa` — Invitation letters, company documents, and conference/meeting travel plans.
   - `Family & Spouse Visa` — Relationship evidence and sponsor filing to join family abroad.
   - `Permanent Residency (PR)` — Honest points and eligibility assessment before test/assessment costs.

4. **Upload Real Photos**
   - **Logo:** Upload `src/assets/photos/logo.png`.
   - **Cover & Office Photos:** Upload clear daylight photos of your office exterior signboard, consultation desk, and team/office interior. Avoid stock/watermarked photos.

5. **Add Chat / WhatsApp Link & Opening Hours**
   - Set **Monday–Saturday `10:00 AM – 6:00 PM`**, **Sunday Closed**.
   - In **Chat**, add your WhatsApp link: `https://wa.me/919039297847`.

6. **Seed Helpful Q&A & Collect Reviews**
   - Ask and answer 3 common questions in the Q&A section (e.g., *"Which countries do you handle visas for?"*, *"How can I book a free consultation?"*, *"Where is your office in Soyat Kalan?"*).
   - Share your Google Review link with genuine clients after their consultations/approvals. Replying politely to every review boosts local Maps rankings.

---

## 5. Connect Google Search Console (Website Indexing)

After deploying your website live:
1. Ensure `site.url` in `src/config/site.js` matches your live HTTPS domain (and rebuild/deploy if changed).
2. Open [https://search.google.com/search-console](https://search.google.com/search-console) using `himanshi.international96@gmail.com`.
3. Add your website URL as a property and verify via DNS TXT record (on Cloudflare DNS) or HTML meta tag.
4. Go to **Sitemaps** in Search Console and submit:
   - `sitemap-index.xml`
5. Use **URL Inspection** on your homepage (`/`), `/visas/`, `/destinations/`, `/about/`, and `/contact/` and click **Request Indexing**.
