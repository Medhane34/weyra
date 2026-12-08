**Weyra Website – Projects Page Content Strategy**

Here’s the structured content plan for the **Projects** page, following the Aligoo Content Strategy Template.

**Phase-one scope (agreed):** this page is the portfolio. Every project is presented in full on this one page — image, place, sector, scale and outcome — so nothing needs a click to be understood. Dedicated `/projects/[slug]` routes come later, when the portfolio grows beyond what one page can carry. No project links are shown until those routes exist.

**Signature moment:** “the index reflows” — filtering by sector or country re-sorts the project records with a short layout transition rather than a page reload. Selecting a record opens its detail inline within the list; the row expands, the rest of the index moves down, nothing navigates away.

---

### 1. Page Hero Section

**TITLE**
Work That Stands in the Ground

**1. Content Mission / Goal**

**Mission**
Establish immediately that Weyra’s claims are backed by built assets — a university campus, road corridors, four agro estates — not by brochures.

**Rewards for the Reader**
- Instant sense of the portfolio’s scale and geography
- Confidence that the company has delivered, not just proposed

**Rewards for Weyra**
- Open the credibility conversation with evidence
- Frame the page as a record, not a gallery

**2. Key Messages**
- Weyra builds across Ethiopia, Uganda and South Sudan
- The portfolio spans education, transport, agro-industry and commercial works
- Selected works are shown with the numbers that matter: value, hectares, status

**3. Content Structure / CTA**
- Short headline (six words or fewer in the display line)
- One supporting paragraph, three lines maximum
- Eyebrow: “Selected works · 2019 — present”
- No buttons in the hero: the index starts immediately below it

**4. Resources**
- One wide hero image: a site in progress at first light (crane, rebar, road corridor)
- Optional hairline stat strip beneath the hero: projects listed, countries, largest contract, hectares

---

### 2. Portfolio at a Glance

**TITLE**
The Record So Far

**1. Content Mission / Goal**

**Mission**
Give the numbers before the individual stories, so a reader who scans only this band still leaves with the scale.

**Rewards for the Reader**
- Four facts that summarise the portfolio without reading further
- A sense of geographic spread

**Rewards for Weyra**
- Reinforce the multi-country, multi-sector position in one glance
- Carry the homepage’s evidence into the portfolio

**2. Key Messages**
- Active in three countries
- Largest secured subcontract: USD 417M within a USD 869M programme
- ≈62,000 hectares under agro development
- Sectors covered: education, transport, agro-industry, real estate

**3. Content Structure / CTA**
- A four-cell hairline grid on a dark band (numbers in gold, labels in chalk)
- Each cell carries a small “i” note for the source caveat, consistent with the rest of the site
- No CTA; this is a statement band

**4. Resources**
- Figures from the 2026 company profile, already verified for Home and About
- Country list: Ethiopia, Uganda, South Sudan

---

### 3. Project Index

**TITLE**
Selected Projects

**1. Content Mission / Goal**

**Mission**
Present every listed project as a complete record on this page — this is the core of the phase-one portfolio.

**Rewards for the Reader**
- Full understanding of each project without leaving the page
- Filtering that narrows to what is relevant to them (sector, country)

**Rewards for Weyra**
- Demonstrate breadth without building dozens of detail routes
- Keep the strongest material visible above any single click

**2. Key Messages**
- Each record is a real engagement with a place, a client context and a scope
- The portfolio is deliberately multi-sector: civil works fund nothing on their own without agro and trade alongside
- Where a figure is unconfirmed, the site says so rather than rounding up

**3. Content Structure / CTA**
- Filter bar: **All · Construction · Transport · Agro-Industry · Real estate**, plus a country switch (**All countries · Ethiopia · Uganda · South Sudan**)
- Each project is a full-width record row: image on one side, on the other an index number, title, location line, sector tag, status tag (Completed / Under delivery / In development), a two-to-three sentence summary, and three key figures (value, scale, duration or hectares)
- A hairline “detail” affordance expands the row in place to reveal: scope bullets, client/partner line, and a short outcome statement — no navigation, no modal
- Rows collapse to a single column on phones; filters become a horizontal scroll strip
- Closing line under the index: “A fuller project archive is in preparation.”

**4. Resources**
- Three existing illustrative images: `project-university.jpg`, `project-roads.jpg`, `project-agro.jpg`
- New images to generate for the remaining records (see Section 7)
- Project facts already held in `web/src/lib/content/home.ts` (`featuredProjects`), extended into a full `projects` collection

**Project records proposed for this phase:**

| # | Project | Location | Sector | Status | Figure |
|---|---|---|---|---|---|
| 01 | Dr. John Garang Memorial University — Expansion | Bor, South Sudan | Education · Construction | Under delivery | USD 417M subcontract within USD 869M programme |
| 02 | Road & Dry Port Construction and Rehabilitation | South Sudan | Transport · Infrastructure | Status to confirm | Contract value to be confirmed |
| 03 | Vertically Integrated Agro-Industry — Four Estates | Mizan, Gambela, Somali & Afar, Ethiopia | Agro-Industry | In development | ≈62,000 ha · USD 5B programme value |
| 04 | Commercial & Real Estate Development | Kampala, Uganda | Real estate | In development | Scope to confirm with client |
| 05 | Bulk Materials Supply Programme | Ethiopia · Uganda · South Sudan | Trading & supply | Ongoing | Cement, bitumen, rebar, aluminium, seed oils |

---

### 4. Landmark Project — Dr. John Garang Memorial University

**TITLE**
A National University, Delivered at Scale

**1. Content Mission / Goal**

**Mission**
Treat the strongest single credential as a story rather than a line item, and anchor the page’s central claim.

**Rewards for the Reader**
- A concrete example of the company’s largest mandate
- Understanding of the financing-plus-delivery combination in practice

**Rewards for Weyra**
- Convert the USD 417M figure into something a partner can picture
- Show the multi-donor, ministry-level context

**2. Key Messages**
- Expansion of a national university campus in Bor, South Sudan
- Subcontracted within a USD 869M programme promoted by Intertorco Europe Ltd for the Ministry of Education
- Delivered by a Grade I contractor operating outside its home market

**3. Content Structure / CTA**
- Full-bleed dark band, image left, narrative right
- Three-line narrative, then a three-item fact list (Client context / Programme / Weyra scope)
- Single quiet link: “Discuss a project of this scale” → `/contact`

**4. Resources**
- `project-university.jpg`
- Programme facts from the company profile and About page

---

### 5. Agro-Industry at Scale

**TITLE**
Land Under Development

**1. Content Mission / Goal**

**Mission**
Make the agro portfolio legible as four distinct estates rather than one vague hectare figure.

**Rewards for the Reader**
- Understanding of what is grown where
- Appreciation of the vertical integration ambition

**Rewards for Weyra**
- Attract off-takers, processors and agro-investors
- Balance the page away from construction-only perception

**2. Key Messages**
- Four estates across Mizan, Gambela, Somali and Afar
- Coffee, palm oil, rubber, rice, sesame, cotton and spices
- From land development through to processing and export

**3. Content Structure / CTA**
- A four-cell estate grid (name, region, hectares, crops), sitting on the hero agro image
- One paragraph beneath on the integrated model
- CTA: “Explore agro opportunities” → `/services#agro`

**4. Resources**
- `project-agro.jpg`
- Estate figures from the profile: 1,000 ha Mizan, 6,000 ha Gambela, 10,000 ha Somali, ~45,000 ha Somali/Afar

---

### 6. How We Deliver

**TITLE**
The Same Discipline on Every Site

**1. Content Mission / Goal**

**Mission**
Turn the portfolio into a statement about method, so the reader trusts the next project too.

**Rewards for the Reader**
- Clarity on how Weyra runs a project
- Reassurance on quality, safety and local labour

**Rewards for Weyra**
- Differentiate from contractors who only show finished photographs
- Link the portfolio back to the service offer

**2. Key Messages**
- Feasibility, financing and execution under one mandate
- Documented quality control and site safety
- Local labour trained on every site
- Environmentally responsible execution

**3. Content Structure / CTA**
- Four short method points in a two-column hairline layout
- Inline service cross-links: Engineering & Construction, Project Financing
- No CTA of its own; the final section carries it

**4. Resources**
- Copy already approved on the Services page (“Why clients and partners work with us”)
- Links to `/services#engineering` and `/services#financing`

---

### 7. Final CTA Section

**TITLE**
Your Project Could Be the Next Record Here

**1. Content Mission / Goal**

**Mission**
Convert portfolio credibility into a qualified conversation.

**Rewards for the Reader**
- A clear, low-friction next step
- Multiple ways to reach the company

**Rewards for Weyra**
- Generate project, financing and supply inquiries from the strongest page on the site

**2. Key Messages**
- Open to construction mandates, financing partnerships and supply contracts
- Ready to engage with serious, documented inquiries

**3. Content Structure / CTA**
- Reuse the site-wide `FinalCta` component for consistency
- Primary: “Discuss a Project” → `/contact`
- Secondary: WhatsApp and direct email

**4. Resources**
- `FinalCta` component, contact facts, WhatsApp number `251991897576`

---

### 8. Assets & Build Notes

**Images to generate for this page** (saved to `web/public/images/`, illustrative stand-ins, to be replaced by client photography):
- `project-hero.jpg` — wide site at first light, crane and rebar silhouette
- `project-real-estate.jpg` — mid-rise commercial block under construction in a city
- `project-supply.jpg` — bulk materials yard being loaded (may reuse `service-supply.jpg`)

**Content the client must confirm before publication:**
- Road & dry port project: scope, contract value, completion status
- Real estate project: whether a named development can be listed at all
- Supply programme: whether it should appear as a project or only as a service
- Whether the USD 5B figure may be shown as programme value on this page
- Any client names that require permission before being published

**Interaction notes:**
- Filtering reflows the list with the approved `layout` + `AnimatePresence` transition (420ms, reduced motion = instant swap)
- Expanding a record animates height and fades the detail block in; only one record is open at a time
- Records are real content in the DOM on load (no client-side-only rendering), so the portfolio is visible and indexable without JavaScript
- Filter state is reflected in the URL (`/projects?sector=agro`) so a filtered view can be shared

---

**Open questions for approval**

1. Is the five-record index the right phase-one breadth, or should real estate and the supply programme be dropped until confirmed?
2. Should each record open inline on click (proposed), or stay permanently open so the page reads as one long portfolio?
3. Do you want status tags (Completed / Under delivery / In development) shown at all, given several statuses are unconfirmed?
4. Should the hero carry a visible filter bar or keep filters down at the index?
