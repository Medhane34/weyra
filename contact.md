**Weyra Website – Contact Page Content Strategy**

Here’s the structured content plan for the **Contact** page, following the Aligoo Content Strategy Template.

**Phase-one scope:** this page is the single destination for every enquiry on the site — project, financing, agro, supply and partnership. It replaces the inline `#contact` anchor that every page currently scrolls to. No map API, no chat widget, no ticketing system: one form, real telephone numbers, one office you can visit. The form posts to a server route that delivers each enquiry by email through Resend: nothing is stored on the site, and no mail client has to open. Delivery needs `RESEND_API_KEY` in the environment, with `ENQUIRY_TO_EMAIL` and — once the domain is verified — `ENQUIRY_FROM_EMAIL`.

**Signature moment:** “the brief writes itself” — as the visitor chooses what the enquiry is about, the prompt inside the message field changes to ask for exactly what that desk needs (a scope and a site; a capital requirement and a stage; a tonnage and a delivery window), and a hairline line above the form names which desk the enquiry lands on. It is the same form, made specific by one selection.

---

### 1. Page Hero Section

**TITLE**
Tell Us What You Are Building

**1. Content Mission / Goal**

**Mission**
Open with an invitation that expects substance, not a polite hello — the page should read as a working desk, not a reception area.

**Rewards for the Reader**
- Immediate confidence that a real person with authority will read the message
- Clear sense that a detailed first message is welcome here

**Rewards for Weyra**
- Enquiries that arrive with scope, place and stage already in them
- Fewer “please send your profile” exchanges

**2. Key Messages**
- One page for every enquiry: project, finance, agro, supply, partnership
- Direct lines to decision-makers, not a general mailbox
- An office in Kampala, operating teams across three countries

**3. Content Structure / CTA**
- Short display headline (four to six words)
- One supporting paragraph, three lines maximum
- Eyebrow: “Contact · Kampala · Addis Ababa”
- No hero buttons: the form begins immediately below, so nothing stands between the visitor and writing

**4. Resources**
- One wide hero image: a desk at the end of a working day — drawings, a phone, a site plan under a lamp (not a smiling receptionist)
- Optional hairline line beneath the hero: two telephone numbers and the email address, on one line in mono

---

### 2. Start an Enquiry

**TITLE**
The Enquiry

**1. Content Mission / Goal**

**Mission**
Put the form above everything else. This is the page’s primary object; the surrounding sections exist to help a visitor fill it in well.

**Rewards for the Reader**
- The shortest possible path from “I want to write” to writing
- A form that asks only what the enquiry actually needs
- Certainty about what happens after they press send

**Rewards for Weyra**
- Structured enquiries that can be routed without a follow-up email
- A first message that already contains the scope needed to answer it

**2. Key Messages**
- Five enquiry types, each with its own required context
- Nothing is stored on the site; the message is delivered to the enquiry mailbox by Resend
- If delivery fails, the page says so in place and offers the email address and telephone as a fallback

**3. Content Structure / CTA**
- Reuse and extend the existing `InquiryForm` rather than writing a second form
- Fields (unchanged unless noted): Name\*, Organisation, Email\*, Telephone, **What is this about?** (select), Project brief\*
- The select drives a contextual line above the message field — “So the engineering desk can answer in one reply, include: scope of works, site location, target start and funding status.” — with a different list per type
- Message prompt inside the textarea changes with the select; nothing already typed is cleared
- Submit: “Send enquiry”, disabled and relabelled “Sending…” while in flight; mono note beside it: “Sent directly to Weyra. Nothing is stored on this site.”
- On success the form clears and an `aria-live` line confirms delivery; on failure the same line names the reason and offers the mailbox and telephone
- Single column on phones, two columns for name/organisation and email/telephone on desktop
- `aria-live` confirmation under the button after submit, including the plain address as fallback

**4. Resources**
- `web/src/components/home/InquiryForm.tsx` (already built, reused here)
- Enquiry types currently defined: General, Engineering & construction, Project financing, Agro-industry, Bulk trading & supply — **Partnerships to be added** for parity with the Partnerships page

---

### 3. Direct Channels

**TITLE**
Or Reach Us Directly

**1. Content Mission / Goal**

**Mission**
Serve the visitor who will not fill in a form — many senior counterparts will simply call or send a WhatsApp voice note.

**Rewards for the Reader**
- Three channels, each with its own niche spelled out
- Numbers they can trust are answered

**Rewards for Weyra**
- Capture the enquiries the form loses
- Keep WhatsApp out of the hero and in a section where it belongs

**2. Key Messages**
- Telephone for anything urgent or already under discussion
- WhatsApp for site photographs, documents and quick coordination
- Email for anything that needs a record and attachments

**3. Content Structure / CTA**
- Three columns on a light band, hairline dividers, mono labels: **Telephone**, **WhatsApp**, **Email**
- Each column: the number or address set large, then one line on what it is best for
- Telephone lists both numbers (`+251 991 897 576`, `+251 934 996 020`); each is a `tel:` link
- WhatsApp is a single `wa.me/251991897576` link with an explicit “Opens WhatsApp” note
- Email is `weyrainvest@gmail.com` as a `mailto:` link
- No response-time promise on this section; the sequence lives in section 6

**4. Resources**
- Contact facts already centralised in `web/src/lib/content/home.ts` (`contact`)
- No new claims

---

### 4. The Office

**TITLE**
Where to Find Us

**1. Content Mission / Goal**

**Mission**
Give the physical address in a form that is useful to someone actually travelling there — building, road, district, city — and state plainly that the group works from more than one country.

**Rewards for the Reader**
- An address they can hand to a driver
- Understanding that Kampala is the regional coordination office, not the only presence

**Rewards for Weyra**
- Fewer “where exactly?” calls
- A credible regional footprint without inventing addresses

**2. Key Messages**
- South Point Mall Building, Gabba Road, Kabalagala, Kampala, Uganda
- Kampala coordinates supply, financing and regional project work
- Delivery teams operate in Ethiopia, Uganda and South Sudan

**3. Content Structure / CTA**
- Two columns: address block on the left (company name, four address lines, “Kampala, Uganda”), a short “finding us” note on the right — South Point Mall on Gabba Road, Kabalagala, on the Ggaba Road side of the city
- A quiet line beneath: “Site visits are by arrangement — write first and we will send directions and a contact on the ground.”
- No embedded map in phase one (see open questions); the address is selectable text so it can be copied
- Hairline “Countries of operation” strip beneath: Ethiopia · Uganda · South Sudan

**4. Resources**
- Address from `contact.addressLines`
- Office role from the About page milestone (“Kampala — A regional base”)

---

### 5. What to Send Us

**TITLE**
What Makes a First Message Useful

**1. Content Mission / Goal**

**Mission**
Teach the visitor how to write an enquiry that gets a real answer — and by doing so, signal what kind of company reads it.

**Rewards for the Reader**
- A checklist they can follow in one pass
- Confidence their message will not be misrouted

**Rewards for Weyra**
- Fewer round trips before a substantive reply
- Visible professionalism at the first contact

**2. Key Messages**
- Say what it is, where it is, and what stage it has reached
- Say what you need from Weyra — a contractor, a partner, capital, or supply
- Attachments welcome; large drawing sets by arrangement
- Confidentiality respected; NDAs signed where needed

**3. Content Structure / CTA**
- Four numbered points, two-column hairline layout, one line each — no icons
- Closing line beneath: “If a detail is confidential, leave it out. We will ask once the conversation is open.”
- No CTA of its own; the form above is the action

**4. Resources**
- Copy consistent with the Partnerships “How a partnership starts” sequence
- Nothing promised about timing or documents here

---

### 6. How We Respond

**TITLE**
What Happens After You Write

**1. Content Mission / Goal**

**Mission**
Replace the silence that usually follows a website form with a legible sequence, so the visitor knows the message was read and what comes next.

**Rewards for the Reader**
- A realistic expectation of the next contact
- Understanding that a first reply may be a question, not a quote

**Rewards for Weyra**
- Fewer duplicate messages sent to every channel
- A stated standard the team can actually keep

**2. Key Messages**
- Every enquiry is read by the desk it belongs to
- A first reply comes from a named person, not a no-reply address
- Where the answer needs a document, the document is sent
- Where Weyra cannot carry the work, it says so

**3. Content Structure / CTA**
- Four steps in sequence on a dark band (numbers, title, one line): **Read**, **Routed**, **Answered**, **Or declined**
- No time commitments in hours or days — sequence only, consistent with how long an evaluation genuinely takes
- Closing note: “Most conversations begin with one meeting and one document. We answer directly.”

**4. Resources**
- Mirrors the Partnerships page process section, shortened to four steps
- Client must confirm the response standard before it is published

---

### 7. Who Handles What

**TITLE**
Where Your Enquiry Lands

**1. Content Mission / Goal**

**Mission**
Make the internal routing visible, so a specialist knows they will reach a specialist.

**Rewards for the Reader**
- Certainty that a technical question reaches a technical desk
- A way to address a message to the right function on first contact

**Rewards for Weyra**
- Enquiries arrive at the right function without being forwarded twice
- Demonstrates organisational depth, echoing the About page structure

**2. Key Messages**
- Engineering & construction — feasibility, design, construction management, quality control
- Finance & administration — project financing, structuring, procurement, accounts
- Commercial & agro-industry — estates, bulk supply, import and export, partners
- Leadership — for partnerships, board-level and institutional correspondence

**3. Content Structure / CTA**
- A four-row hairline table: **Enquiry** / **Desk** / **Address to** — the third column naming the function rather than a personal name, so it does not age
- Each row links to the matching service section (`/services#engineering`, `/services#financing`, `/services#agro`, `/services#trading`) where one exists
- No email addresses per desk in phase one (single mailbox; see open questions)

**4. Resources**
- Functions from `web/src/lib/content/about.ts` (`structure.functions`)
- Service anchors already live on `/services`

---

### 8. Closing Section

**TITLE**
One Counterparty, One Conversation

**1. Content Mission / Goal**

**Mission**
Close the page without a second form. The shared `FinalCta` carries a form of its own, so reusing it here would put two forms on one page and ask the visitor to choose.

**Rewards for the Reader**
- No duplicate ask at the end of a page that already asked
- A last line that reads like a signature

**Rewards for Weyra**
- A clean page ending that does not compete with the enquiry form
- Consistency with the rest of the site without repetition

**2. Key Messages**
- Bring the project, the mandate or the requirement as it stands
- Weyra will tell you plainly whether it can carry it
- If it cannot, it will say so

**3. Content Structure / CTA**
- A quiet band: one display line, one short paragraph, and a “Back to the enquiry” link that returns to the form (a `#enquiry` anchor on section 2)
- Secondary links only: WhatsApp and email, in mono
- No `FinalCta` component

**4. Resources**
- Copy distilled from `FinalCta`’s default body
- Contact facts as above

---

### 9. Assets & Build Notes

**Images to generate for this page** (saved to `web/public/images/`, illustrative stand-ins, to be replaced by client photography):
- `contact-hero.jpg` — a working desk late in the day: site drawings, a phone, a lamp, a site plan, no people posing
- Optional `contact-office.jpg` — a modest corporate entrance or meeting room with daylight, if the office section needs an image; the section works without one

**Signature interaction (the brief writes itself):**
- Selecting an enquiry type rewrites the prompt line and the textarea placeholder; the change is a 160ms fade, no layout jump, and only the prompt text changes — never what the visitor has typed
- The desk name above the form updates in the same transition (“This goes to the engineering desk”)
- Server-rendered with the default type selected, so the form is complete and usable without JavaScript
- Reduced motion: instant swap, no fade

**Delivery (Resend), as built:**
- `web/src/app/api/enquiry/route.ts` validates the payload, throttles a connection to five enquiries a minute, and sends a plain-text and HTML email with `replyTo` set to the enquirer
- `RESEND_API_KEY` is already present in `.env.local`; `ENQUIRY_TO_EMAIL` now defaults to `info@weyragroup.com.et`, and local testing points it at the Resend account owner because Resend's shared sender `onboarding@resend.dev` may only deliver to that address
- Production needs `weyragroup.com.et` verified at resend.com/domains and `ENQUIRY_FROM_EMAIL` set to a sender on that domain; until then enquiries cannot reach any other address

**Site-wide change this page required:**
- Every `#contact` anchor and `/#contact` link currently points at the shared `FinalCta` on the home page. Once `/contact` exists, primary CTAs (navbar, hero, footer, all final CTAs) should point to `/contact`, and `FinalCta` should keep its section for in-page scrolling only. **This is a copy-and-link change across `Navbar`, `Footer`, `Hero`, `FinalCta`, `ServicesHero`, `PartnershipsHero`, `Tracks`, `Governance`, `LandmarkProject` and `PartnershipsSection`** — proposed for the build step, not this outline.

**Content the client must confirm before publication:**
- Whether the two telephone numbers are Ethiopian lines and whether a Kampala number exists — the published address is in Kampala while both published numbers are `+251`
- That `info@weyragroup.com.et` exists and is monitored before launch — confirmed at approval, and it has replaced the previous Gmail address sitewide, so the mailbox must be live on the domain
- Office hours, and whether the Kampala office receives visitors without an appointment
- Whether an Ethiopia office address may be published (Addis Ababa) or should stay “operating presence”
- Whether enquiries should route to specific addresses per desk, or stay in one mailbox for phase one
- Whether a Google Maps embed is acceptable, given it loads a third-party script (see open questions)

**Accessibility and behaviour notes:**
- Every input has a visible label, `*` markers are `aria-hidden` with the requirement stated in the label text, and the confirmation is an `aria-live` region
- The enquiry-type change announces via the same live region, so a screen-reader user knows the prompt changed
- Telephone and WhatsApp links are real links, not JavaScript handlers

---

**Approved decisions**

1. **The enquiry form opens the page directly under the hero** (as proposed). No direct-channels band in front of it; telephone, WhatsApp and email sit in section 3.
2. **Static “how to find us” description** (as proposed). No Google Maps embed, no third-party script, no location image.
3. **One mailbox: `info@weyragroup.com.et`.** It replaces `weyrainvest@gmail.com` sitewide, and section 7 routes by desk label rather than by separate addresses.
4. **Quiet signature closing band** (as proposed). The shared `FinalCta` is not reused here, so the page never asks twice.
