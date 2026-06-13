# MECHWEALTH Contact Page — Content Specification v1.0
**URL:** `/contact/` (KN mirror: `/kn/contact/`) · **Template:** ServiceLayout variant "Contact"
**SEO:** Title tag: `Contact MECHWEALTH | Talk to Kirankumar K, Vijayapura` · Meta description: `Call, WhatsApp, or book a free 15-minute consultation with Kirankumar K in Vijayapura. Help in Kannada and English, for clients across India.` · Target keyword: `financial consultant Vijayapura contact`

**Page design intent (one line):** this is not a "contact page" — it is a *"meet the person"* page. Every section reinforces: you will talk to one real, qualified human, in your language, without pressure.

---

## 1. Hero Section
**Purpose:** Replace the cold "Contact Us" pattern with a personal welcome; put the founder and the single primary action above the fold on a 360px screen.

**Heading (H1):** Talk to Me Directly — No Call Centre, No Sales Team

**Subheading:** I'm Kirankumar K, the person behind MECHWEALTH. When you call, message, or book a slot, you reach me — an engineer who will listen first and explain in plain words. ಕನ್ನಡದಲ್ಲಿಯೂ ಮಾತನಾಡಬಹುದು. (You can also talk in Kannada.)

**Content copy:** *(Visual note for later phases: founder photo — seated, warm — beside this text per Photography spec; not a stock handshake.)* One line under subheading: "First consultation is free. No obligation, no pressure — that's a promise, not a tagline."

**CTA (primary, amber):** Book a Free 15-Minute Call
**CTA (secondary, WhatsApp):** Message Me on WhatsApp

---

## 2. Trust Introduction
**Purpose:** Answer the unspoken question "who am I actually contacting, and can I trust them?" before asking for anything.

**Heading (H2):** Before You Reach Out, Here's What You Should Know

**Subheading:** Three honest commitments, so you know exactly what to expect.

**Content copy:**
- **You talk to a registered professional.** AMFI-registered Mutual Fund Distributor (ARN-195327), IIFL Authorised Person, and IRDAI-certified insurance professional. My credentials are at the bottom of every page — check them.
- **You will never be pushed.** My first job is to understand your situation. If something isn't right for you — including my own services — I'll say so.
- **You can speak your language.** Kannada, English, or Hindi — explain your situation the way you're comfortable. Money matters are confusing enough without a language barrier.

**CTA:** none (trust sections don't sell — deliberate restraint).

---

## 3. Ways to Contact
**Purpose:** Give every persona their natural channel in one glance — seniors call, young users WhatsApp, planners book.

**Heading (H2):** Choose Whatever Feels Easiest

**Subheading:** Four ways to reach me. They all lead to the same person.

**Content copy (4 contact cards):**
1. **📞 Call me** — Best for: talking it through directly. **8660765416** · Mon–Sat, 10 AM – 5 PM IST. If I'm with a client, I call back the same day.
2. **WhatsApp** — Best for: quick questions, sharing photos of documents (old share certificates, policy papers). Reply usually within a few working hours.
3. **Book a slot** — Best for: a proper, unhurried conversation. Pick a time that suits you; I'll call you. 15 minutes, free.
4. **Email** — Best for: detailed queries or documents. **info@mechwealth.in** · Reply within 1 working day.

**CTA copy (per card):** Call Now · Chat on WhatsApp · Pick a Time · Write to Me

---

## 4. "How I Can Help" Section
**Purpose:** Route the visitor to the right conversation before contact — better-qualified calls, less confusion.

**Heading (H2):** Tell Me What's on Your Mind

**Subheading:** Whatever stage you're at — "I know nothing" is a perfectly good starting point.

**Content copy (6 entries, each one plain-language sentence):**
- **"I want to start investing but don't know how."** → We'll start from zero: demat account or SIP, explained simply.
- **"I want to protect my family."** → A free review of your life and health insurance — what you have, what's missing.
- **"My family has old share certificates."** → I'll help you find out what they're worth and recover them — even decades-old ones.
- **"Our dividends or shares went to IEPF."** → Step-by-step claim assistance, including for inherited investments.
- **"I want to learn trading properly."** → Honest education in Kannada and English. No tips, no profit promises — skills.
- **"I'm not sure what I need."** → That's the most common one. Book the free call and we'll figure it out together.

**CTA:** Not sure where you fit? Start with the free call →

---

## 5. Expected Response Times
**Purpose:** Set precise expectations — predictability is trust (the engineer's brand expressed as a service promise).

**Heading (H2):** When You'll Hear Back From Me

**Subheading:** I'm one person, not a call centre — so here are honest timelines instead of "we'll get back to you shortly."

**Content copy (table):**
| You reach out via | You'll hear back |
|---|---|
| Phone call (missed) | Same working day |
| WhatsApp | Within a few hours, Mon–Sat 10–5 |
| Booked slot | At your chosen time — I call you |
| Email / website form | Within 1 working day |

Plus one line: "Sundays I'm with my family — messages sent on Sunday get answered Monday morning. I think you'll agree that's the right priority."

**CTA:** none.

---

## 6. Consultation Process
**Purpose:** Remove fear of the unknown — show exactly what happens after contact (the signature ProcessSteps pattern).

**Heading (H2):** What Happens After You Contact Me

**Subheading:** A clear 4-step process. No surprises — that's the engineering way.

**Content copy:**
1. **We talk (15 minutes, free).** You tell me your situation in your own words. I listen and ask a few questions.
2. **I tell you honestly what I can do.** Which service fits, what it involves, what it costs (if anything), and what I *can't* help with.
3. **You take your time.** No follow-up pressure, no daily calls. You decide when you're ready.
4. **We proceed step by step.** Documents, paperwork, and platforms — I guide you through each stage and stay available after.

**CTA:** Start with Step 1 — Book Your Free Call

---

## 7. Appointment Booking Section *(anchor: #book)*
**Purpose:** House the Calendly embed (click-to-load) — the structured conversion point service pages link to.

**Heading (H2):** Book Your Free 15-Minute Consultation

**Subheading:** Pick a date and time that suits you. I'll call you — you don't need any app or video setup.

**Content copy:** "Choose a slot below. You'll get a confirmation by SMS and email. If no slot suits you, just call or WhatsApp me instead — the calendar is for convenience, not a gate." *(Implementation note: static panel + 'Show available times' button loads Calendly on click; phone + WhatsApp always visible beside it as fallback per Frontend Architecture §10.)*

**CTA:** Show Available Times

---

## 8. WhatsApp-First Contact Section
**Purpose:** Lean into the channel most of the audience actually lives on; make document-sharing the hero use case.

**Heading (H2):** Easiest Way? Just WhatsApp Me

**Subheading:** Most of my clients start with a simple WhatsApp message — many in Kannada.

**Content copy:** "Found old share certificates? Take a photo and send it. Confused by a policy document? Send it across. A photo and one line — 'what is this worth?' or 'is this policy good?' — is a perfectly good first message. I'll reply personally." Pre-filled message on tap: *"Hi Kirankumar, I found your website. I'd like help with ___."*

**CTA:** Open WhatsApp Chat *(button shows the number 8660765416 beneath it for users who prefer to save the contact first — a senior-friendly touch).*

---

## 9. Service Selection Section *(the lead form)*
**Purpose:** The structured capture path for form-preferring users; service dropdown pre-qualifies the conversation.

**Heading (H2):** Or Send Me Your Details — I'll Call You

**Subheading:** Four fields, twenty seconds. I'll call you back within one working day.

**Content copy — form fields:** Your Name · Phone Number · City · What do you need help with? *(dropdown: Demat & Trading Account / Mutual Funds & SIP / Life or Health Insurance / Old Share Certificates / IEPF Claim / Trading Course / Not sure — help me decide)* · Anything you'd like to add? (optional) · ☐ **Consent:** "I agree that Kirankumar may contact me about my enquiry. My details won't be shared with anyone else."

**Post-submit (thank-you page) copy:** "Got it — thank you. I'll call you within one working day. If it's urgent, WhatsApp me at 8660765416."

**CTA:** Request a Call Back

---

## 10. Office Information
**Purpose:** Physical existence = legitimacy, especially for senior and local personas; anchors local SEO (NAP).

**Heading (H2):** Visit Me in Vijayapura — or Work With Me From Anywhere

**Subheading:** Local office, all-India service.

**Content copy:** "**Office:** MECHWEALTH, [full street address], Vijayapura, Karnataka [PIN]. **Hours:** Monday–Saturday, 10 AM – 5 PM IST. Walk-ins welcome, but a quick call first means I can keep time reserved for you. **Not in Vijayapura?** No problem — clients across India work with me entirely over phone, WhatsApp, and online platforms. Account opening, investments, insurance, IEPF claims, and training all work fully online." *(Implementation note: embedded map is a static image linking to Google Maps — no map JS on load, per performance budget. NAP must match Google Business Profile exactly.)*

**CTA:** Get Directions (opens Google Maps)

---

## 11. Founder Contact Card
**Purpose:** The page's emotional anchor — a literal "card" of the human you're contacting; doubles as the save-my-contact utility.

**Heading (H3, inside card):** Kirankumar K

**Subheading (role line):** Founder, MECHWEALTH · MTech (Mechanical Engineering) · Vijayapura, Karnataka

**Content copy:** "AMFI-Registered Mutual Fund Distributor (ARN-195327) · Authorised Person, IIFL Capital Services Ltd · IRDAI-Certified Insurance Professional. Languages: Kannada · English · Hindi." One personal line beneath: *"I left engineering, but I never left the engineer's method: understand first, plan carefully, build to last. That's how I treat your money."*
📞 8660765416 · ✉️ info@mechwealth.in

**CTA:** Save My Contact *(downloads a .vcf vCard — small, thoughtful, senior-friendly; implementation: static file in /downloads/)*

---

## 12. FAQ Section
**Purpose:** Remove the last hesitations specific to *contacting* (not service FAQs — those live on service pages). Feeds FAQPage schema.

**Heading (H2):** Common Questions Before Reaching Out

**Q1 — Is the first consultation really free?** Yes — genuinely free, with no obligation. Fifteen minutes for you to explain your situation and for me to tell you honestly whether and how I can help.

**Q2 — Will you pressure me to buy something?** No. I'll give you clear information and my honest view, then leave the decision with you. No daily follow-up calls, no countdown offers.

**Q3 — Can we talk in Kannada?** ಖಂಡಿತ! (Of course!) Kannada, English, or Hindi — whichever is comfortable. This entire website is also available in Kannada.

**Q4 — I'm outside Karnataka. Can you still help me?** Yes. Everything works online and over the phone for clients anywhere in India. Only office walk-ins are Vijayapura-specific.

**Q5 — Is my information safe if I fill the form?** Yes. Your details come only to me, are used only to respond to your enquiry, and are never sold or shared. See the Privacy Policy for full details.

**Q6 — Can I just ask a small question without becoming a client?** Absolutely — WhatsApp me. Helping someone understand their situation costs nothing, and that's how most client relationships start anyway.

---

## 13. Compliance Notes
**Purpose:** The canonical Notice component, contact-page variant — honesty as a design feature.

**Heading (H3):** Please Read — The Honest Fine Print

**Content copy (Notice panel, amber.100):** "I am a Mutual Fund Distributor (AMFI ARN-195327), an Authorised Person of IIFL Capital Services Ltd (AP ID: [###]), a life insurance agent of ICICI Prudential Life (code: [###]), and a POSP of RenewBuy (IRDAI POSP no.: [###]). I am **not** a SEBI-registered Investment Advisor — I do not provide investment advice or stock tips, including over WhatsApp or in free consultations. I earn commission from product companies as per regulations. Mutual fund and securities investments are subject to market risks; read all related documents carefully. Insurance is the subject matter of solicitation. Training programs are educational only."

**CTA (tertiary link):** Read the full Disclaimer →

---

## 14. Final CTA Section
**Purpose:** Close the page for the scroller who read everything but hasn't acted — warm, low-pressure, founder-voiced.

**Heading (H2):** Whenever You're Ready, I'm Easy to Reach

**Subheading:** One phone number. One person. No pressure.

**Content copy:** "You don't need to have it all figured out before contacting me — most people don't. Bring your question, your confusion, or that old folder of certificates from the cupboard. We'll take it from there, one clear step at a time."

**CTA (primary, amber):** Book a Free 15-Minute Call
**CTA (secondary, WhatsApp):** WhatsApp Me Now
**(Beneath, tertiary text link):** Or simply call 8660765416 — Mon–Sat, 10 AM to 5 PM

---

## Page-level notes
- **Mobile order = exactly sections 1→14** (the order above is the conversion narrative: human → trust → channels → routing → expectations → process → conversions → proof → reassurance → close).
- **CTA hierarchy compliance:** amber appears once per viewport; WhatsApp green only on WhatsApp actions; all per Token spec.
- **Kannada version:** full translation including the form, dropdown options, consent text, and pre-filled WhatsApp message (KN opener).
- **Open item carried forward:** real street address + PIN, professional email confirmation, and the three credential numbers ([###]) must be inserted before this page ships.
