# Content Inventory — philsplace.net.nz (existing site, fetched 2026-08-15)

Source: https://www.philsplace.net.nz/ — five pages fetched via curl (raw HTML,
not a summarizer) and parsed with BeautifulSoup so headings/paragraphs/
testimonials below are **verbatim**, including the site's own typos
("dinnner", inconsistent em-dashes, "provide" instead of "provided").

Site pages found (WordPress permalinks):
| Page | URL |
|---|---|
| Home | https://www.philsplace.net.nz/ |
| About | https://www.philsplace.net.nz/about/ |
| Contact | https://www.philsplace.net.nz/contact-us/ |
| Restaurant | https://www.philsplace.net.nz/phils-place-restaurant/ |
| Catering | https://www.philsplace.net.nz/wedding-event-catering/ |

---

## Verified NAP / facts (cross-checked against the brief, all confirmed live on site)

- Phone (Nelson Wedding & Event Catering): **03 544 6796** — appears on Home, About, Contact (primary block), Restaurant, Catering.
- Phil's mobile: **027 4100 152** (site renders it two ways: "0274 100 152" on Contact page, "027 4100 152" on Restaurant page — same number, inconsistent spacing on the old site).
- Club Waimea (restaurant) phone: **03 543 9179**.
- Address: **Club Waimea, 345 Queen Street, Richmond**.
- Postal address (catering side): "Nelson Wedding Catering, P.O. Box 3845, Richmond" — note the old site drops "& Event" here; official business name used everywhere else is **Nelson Wedding & Event Catering**.
- Buffet: **Saturdays, from 5.30pm**.
- A La Carte: **Thursdays to Sundays, from 5.30pm**. Dishes range **$14 to $28**.
- Bar access: "Although Club Waimea is open to the public / walk in traffic, guests just need to see Phil or staff on arrival for a visitors pass if you are wanting to use the bar."
- Catering: up to 1,000 people, anywhere in the Nelson region.
- Club Waimea private functions: 20–300 people.
- Weddings: "as few as 30 guests to larger receptions with 100's of guests."
- 20+ years experience (stated multiple times, e.g. "With over 20 years experience...").
- Past clients (Events section, catering page): National Party, Labour Party, New Zealand Police, Nelson City Council, Saxton Fruit, South Pine (Nelson) Ltd Social Club, Nelmac Social Club, Diabetes Nelson, Rowing New Zealand.
- Google Maps place ID for Club Waimea (reused from the live embed, safe to reuse on the new site): coordinates `-41.335659051375515, 173.1766860159216`, CID `0xfb7945525c11893c`.

### ⚠️ Discrepancy found — flagging, not resolving silently
The Contact page duplicates its two contact blocks (an artifact of the old
theme building separate "desktop" and "mobile view" column sets instead of
one responsive block — exactly the dated technique this rebuild replaces).
The two copies disagree with each other:
- Primary block: phone **03 544 6796**, hours "Saturdays, from 5.30pm" (buffet) / "Thursdays to Sundays, from 5.30pm" (a la carte).
- Duplicate "mobile view" block: phone **03 541 9558** (appears nowhere else on the entire site), hours "Thursdays to Sundays, from 5.30pm" / "Wednesdays to Sundays, from 5.30pm".

**Resolution used for the rebuild:** the brief's stated facts match the
*primary* block and the dedicated Restaurant page (which independently
confirms Sat buffet / Thu–Sun a la carte with no duplication). Going with
**03 544 6796** and **Sat buffet / Thu–Sun a la carte** everywhere.
**TODO for client:** confirm 03 541 9558 isn't a live number that should be
kept somewhere (old landline? Club Waimea reception direct line?) — it is
not used anywhere on the new site pending that confirmation.

---

## Home (`/`)

**Title:** Phil's Place and Nelson Wedding & Event Catering. Nelson, Tasman
**Meta description:** Specialists in catering in the Nelson region for up to 1,000 people. Offering delicious food whether buffet style or set menus – giving you a choice of menu options to suit your budget and the flexibility to change things.

Hero eyebrow/label: "Specialists at Catering"

**Two-brand split section:**

> ### Catering
> ### Wedding & Event Catering for the Nelson Tasman region
>
> Specialists in catering anywhere in the Nelson region for up to 1,000 people. Offering delicious food whether buffet style or set menus – giving you a choice of menu options to suit your budget and the flexibility to change things. We also offer a full service where you can choose to have cutlery, crockery and linen as well as serving staff on hand to help the event go smoothly.
>
> [Get in touch → /contact-us/]

> ### Phil's Place
> ### Buffet & A La Carte Restaurant @ Club Waimea

**Wedding & Event Catering block (repeated heading "Wedding & Event Catering"):**
> When it comes to catering, buffets are our specialty but if this does not suit your event, delicious set menus are also offered. We offer options to suit any budget.
>
> No matter where your event is in the Nelson region we can be there. Providing a catering service in a remote, outdoor location is second nature to Nelson Wedding & Events Catering. You can choose to have your meal on a beach, up a mountain or in a paddock.
>
> We can help you successfully organise your wedding, conference or outdoor event.
>
> [Find out more → /wedding-event-catering/]

**Phil's Place block (repeated heading "Phil's Place"):**
> An A La Carte and Buffet restaurant at Club Waimea, owned and run by award-winning chef, Phil Hazeldine.
>
> Offering great food from Thursday to Sunday, Phil's Place is also available for private functions, where we can cater for 20 to 300 people.
>
> Come in and join us for a delicious dinner or book your function with Phil.
>
> [Find out more → /phils-place-restaurant/]

**Testimonials section**, heading: "What people say..." (all 9, see Testimonials section below — appear here in full).

Note: the copy above inconsistently spells the catering brand "Nelson Wedding & Events Catering" (plural "Events") once, vs. "Nelson Wedding & Event Catering" (singular) everywhere else including the page title. Using the singular "Event" form site-wide on the rebuild — it's the dominant usage (title tag, nav, headings, all other pages).

---

## About (`/about/`)

**Title:** About Phil's Place and Nelson Wedding & Event Catering
**Meta description:** Phil Hazeldine has worked in catering since leaving school at 18 and is passionate about it. He has been catering in the Nelson region for over 20 years. He is one of the most experienced marquee chefs in Nelson, and has catered for parties of up to 1,000 people.

Heading: "About Us"

> Phil Hazeldine has worked in catering since leaving school at 18 and is passionate about it. He has been catering in the Nelson region for over 20 years. He is one of the most experienced marquee chefs in Nelson, and has catered for parties of up to 1,000 people.
>
> Phil's experience means that he has worked in many venues, so he knows what setup will work best for functions in any location. Experience and planning ensure that your event goes smoothly.
>
> Demonstrating his passion and innovation for food, Phil has won a few awards over the years. In 1998 he won NZ Best Pie Maker, and 12 years ago he came runner up in All Clubs NZ Chef Competition. More recently, Phil is involved with Fish & Game, and has helped develop a game bird night that is held in August.
>
> Keeping up to date with food trends is important to Phil – he loves to create his own dishes. If he's not in the kitchen, you can find Phil outdoors. He loves to hunt, gather food and fish. Drag racing and old school muscle cars are also a passion and Phil has played soccer for most of his life.

Photos shown here (image-grid, 4 photos): `Phil-330x230.jpg` (portrait), `phils-place-23-330x230.jpg`, `phils-place-27-330x230.jpg`, `phils-place-20-330x230.jpg`.

**TODO (flag, don't invent):** the "12 years ago" for the Chef Competition
runner-up is relative to whenever that copy was originally written (site
unknown vintage, but WordPress upload folder is dated 2021) — so on today's
calendar that reads as "~1998 + a while, then ~2009-ish." Rebuild keeps the
line as **"In 1998 he won NZ Best Pie Maker, and was runner-up in the All
Clubs NZ Chef Competition a few years later"** rather than repeating a
"12 years ago" that's now inaccurate, and rather than inventing a fake exact
year. Confirm exact competition year with Phil if precision matters.

Testimonials: all 9, same as Home.

---

## Restaurant (`/phils-place-restaurant/`)

**Title:** Phil's Place Restaurant - Phil's Place
**Meta description:** Dishing up a delicious Buffet & A La Carte menu @ Club Waimea on 345 Queen Street, Richmond. Come in to Phil's Place and enjoy amazing food created by award-winning chef Phil Hazeldine.

Heading: "Phil's Place"
Sub-heading: "Buffet & A La Carte Restaurant @ Club Waimea, 345 Queen Street, Richmond"

> Dishing up a delicious Buffet & A La Carte menu @ Club Waimea on 345 Queen Street, Richmond. Come in to Phil's Place and enjoy amazing food created by award-winning chef Phil Hazeldine.
>
> You can also have your next function right here, we can cater for 20 to 300 people.

**"Buffet & A La Carte" section:**
> Dishing up delicious buffet and A La Carte food at Club Waimea.
>
> **Buffet:** Saturdays, from 5.30pm
> **A La Carte:** Thursdays to Sundays, from 5.30pm
> A La Carte menu dishes range from $14 to $28
>
> Although Club Waimea is open to the public / walk in traffic, guests just need to see Phil or staff on arrival for a visitors pass if you are wanting to use the bar.

Photos in this section: `Phil-330x230.jpg`, `phils-place-5-330x230.jpg`, `phils-place-14-330x230.jpg`, `phils-place-13-330x230.jpg`.

**"Available for Functions" section:**
> You can rely on us for your function at Club Waimea. With over 20 years experience we can deliver tasty food, well prepared and served, on time and to a specified budget.
>
> We can cater from 20 people through to 300 people at Club Waimea, for any occasion such as, weddings, meetings, business lunches and breakfasts, conferences, product launches, business openings, training sessions, retirements and so much more.
>
> You can choose from delicious buffets, set menus, platters and also teas and coffees. Please contact us with your requirements and we will be happy to provide a quote.

Photos in this section: `phils-place-11-330x230.jpg`, `phils-place-2-330x230.jpg`, `phils-place-1-330x230.jpg`, `phils-place-28-330x230.jpg`.

Testimonials: all 9, same as Home.

**No menu is published anywhere on the old site** — "Buffet & A La Carte" section states pricing range only ($14–$28), no dish names. Flagging for Step 3: build a real menu component with clearly-marked placeholder dishes within that price band.

---

## Catering (`/wedding-event-catering/`)

**Title:** Nelson Wedding & Event Catering. Catering for the Nelson Tasman region
**Meta description:** Nelson Wedding & Event Catering covers everything for your wedding reception catering needs. Our service can be provided for weddings with as few as 30 guests to larger receptions with 100's of guests.

Heading: "Wedding & Event Catering"
> Nelson Wedding & Event Catering covers everything for your wedding reception catering needs. Our service can be provided for weddings with as few as 30 guests to larger receptions with 100's of guests.

In-page jump nav: Weddings | Events | Marquees (anchors to the three sections below).

**"Weddings" section** (photos: `phils-place-23`, `phils-place-9`, `phils-place-5`, `phils-place-15`):
> Our wedding catering service can be provide for as few as 30 guests to larger receptions with 100's of guests, at your chosen venue.
>
> In addition to a wide range of buffet and set menus, created by award-winning chef, Phil Hazeldine, we can also provide cutlery, crockery, table linen and serving staff.
>
> We understand that a wedding organiser has a budget to work within and may have specific tastes to please. Our flexible menu selection enables you to have the food you want, that suits your budget.
>
> Please check out our sample menus below for suggested menu options.

**⚠️ TODO — no menus exist.** This line promises sample menus "below" and
none are published anywhere on the live site. Building a real menu
component for the catering page with clearly-marked placeholder dishes (see
Step 3 menu build) rather than leaving this promise unfulfilled again.

**"Events" section** (photos: `phils-place-2`, `phils-place-24`, `phils-place-18`, `phils-place-7`):
> You can rely on us for your event or corporate function in the Nelson region. With over 20 years experience we can deliver tasty food, well prepared and served, on time and to a specified budget.
>
> Whether it is a small gathering or a large event we can cater for anything such as, meetings, business lunches and breakfasts, conferences, product launches, business openings, training sessions, retirements and so much more.
>
> You can choose from delicious buffets, set menus, platters and also teas and coffees during breaks. Please contact us with your requirements and we will be happy to provide a quote.
>
> Some of our previous customers: National Party, Labour Party, New Zealand Police, Nelson City Council, Saxton Fruit, South Pine (Nelson) Ltd Social Club, Nelmac Social Club, Diabetes Nelson, Rowing New Zealand

**"Marquees" section** (photos: `phils-place-19`, `phils-place-29`, `phils-place-3`, `phils-place-30`):
> Delivering hot and cold food to remote locations and serving it well is a skill that we have developed over 20 years.
>
> Nelson Wedding & Event Catering are your outdoor catering specialists. The Nelson / Tasman region has many beautiful outdoor locations available for weddings, barbeques and celebration parties and some of the sunniest weather in the world in which to enjoy it.
>
> We can provide perfectly prepared meals to your guests – taking care of the food preparation, transportation and presentation at your venue. Our chefs and serving staff will ensure that every detail is taken care of so you can enjoy the day, whatever the occasion or celebration.

Testimonials: all 9, same as Home.

---

## Contact (`/contact-us/`)

**Title:** Contact Nelson Wedding & Event Catering or Phil's Place
**Meta description:** Contact Nelson Wedding & Event Catering for the Nelson Tasman region or Contact Phil's Place Buffet & A La Carte Restaurant@ Club Waimea

Heading: "Contact Us"

**Catering contact block:**
> ### Catering
> ### Wedding & Event Catering for the Nelson Tasman region
>
> If you would like to talk about your wedding or event catering needs, please give us a call, send us an email or fill out the quick form below.
>
> 03 544 6796 · 0274 100 152 · [Email us]
>
> Nelson Wedding Catering, P.O. Box 3845, Richmond

**Phil's Place contact block:**
> ### Phil's Place
> ### Buffet & A La Carte Restaurant @ Club Waimea
>
> Book your table at Phil's Place.
>
> Saturdays, from 5.30pm · Thursdays to Sundays, from 5.30pm
>
> Club Waimea: 03 543 9179 · [Email Club Waimea]
>
> 345 Queen Street, Richmond

Google Maps embed present (Club Waimea, coordinates noted above).

**Current form** (Formidable Forms plugin, one generic form used for both
businesses — no differentiation between a catering enquiry and a restaurant
booking, which is exactly the gap Step 3 fixes with two distinct forms):
fields are Name*, Email*, Phone*, Subject, Message. Submits via WordPress
AJAX to a Formidable endpoint — not reusable off-WordPress, so the rebuild
posts to a clearly marked placeholder endpoint per the brief.

No testimonials on this page (the only one of the five that doesn't repeat all 9).

---

## Testimonials (verbatim, all 9, as they appear — currently repeated in full on Home/About/Restaurant/Catering)

1. "We would like to thank you Phil, and your staff, for putting on such a wonderful meal on the occasion of Bob's 50th Anniversary celebration. We had many compliments about the meal on the night." — **Bob & Betty**

2. "To Phil, Thank you so much for the wonderful food and the preparation made for our lovely day. Keep the good work up! Yours overwhelmed, Craig and Tania." — **C & T Tottrell**

3. "Dear Phil and the team, we would like to say a huge thank you for doing our reception for our wedding on the 14th February. The food was amazing, everything was done beautifully. Jason and I were very pleased, all our friends paid huge compliments to your work on the night. Thank you so much." — **J and M McCauley**

4. "Dear Philip, Our grateful thanks to you and your staff, for the success of Jack's 90th birthday dinnner. Food and service, excellent as always." — **Ni G.** *(site's own spelling of "dinnner" kept verbatim in this inventory; corrected to "dinner" when quoted on the new site since it's a typo, not a stylistic choice)*

5. "To Phil and staff, Thank you all very much for making our special day so wonderful. The food was great and the service fantastic. Thanks heaps guys!" — **L & B Jennings**

6. "To Phil, Thank you so much for putting on such a lovely meal for our wedding. It was very much appreciated by us and many of our guests commented on how nice it was. Once again, thank-you." — **J & G Andrews**

7. "Once again Phil you excelled yourself, we have had many favourable comments on the meal at our 25th Silver Wedding." — **L & D Busch**

8. "Dear Phil, This is very late and you may not remember us at all, but I wanted to thank you and your staff for the amazing way you saved the day back in November when Anthony and I got married. We were the ones who had the powercut an hour before the reception. Now I don't know how you did it, but when dinner was served you would never have guessed that there had been a big crisis with the food etc. It was such a wonderful dinner – our whole day was perfect and I want to thank you so much for everything you did to make it the most special day of my life." — **Katie M.**

9. "Hi Phil, Mike and I would like to thank both yourself and your staff for putting on an amazing meal for our wedding reception. All our friends and family enjoyed the meal and everyone commented how great it was, especially the Phad Thai! Thanks for making it so easy for us with both food customisation and dietary requirements when preparing our menu and for contributing to making our night a success. We highly recommend Nelson Wedding & Event Catering." — **Nicole and Mike Firestone**

### Selection for the new site (Step 3 asks for best 4–5, trimmed to two sentences, attributions kept as written)

Picking for range: a wedding (#3 or #9), a milestone birthday (#4 or #1), a
big-name/most-quotable line (#9 — "Phad Thai" is a great specific, vivid
detail), and the standout recovery story (#8, trimmed hard since it's the
longest). Chosen 5:

1. **#9 (Nicole and Mike Firestone)** — trim to: *"Mike and I would like to thank yourself and your staff for putting on an amazing meal for our wedding reception. We highly recommend Nelson Wedding & Event Catering."*
2. **#3 (J and M McCauley)** — trim to: *"We would like to say a huge thank you for doing our reception for our wedding — the food was amazing, everything was done beautifully."*
3. **#1 (Bob & Betty)** — trim to: *"Thank you Phil and your staff for putting on such a wonderful meal for Bob's 50th Anniversary celebration. We had many compliments about the meal on the night."*
4. **#8 (Katie M.)** — trim to: *"You saved the day when we had a powercut an hour before our reception — you'd never have guessed there'd been a crisis. Our whole day was perfect."*
5. **#7 (L & D Busch)** — trim to (already short, used near-verbatim): *"Once again Phil you excelled yourself — we've had many favourable comments on the meal at our 25th Silver Wedding."*

---

## Header / Footer / global elements

- Logo: `Phils-Place-logo-95h-A.png` (1x), `Phils-Place-logo-190h-A.png` (2x retina), alt text on old site: "Phil's Place".
- Favicons exist at 32/57/76/120/152px (`Phils-Place-favicon-*.png`) — old site has proper favicon coverage; rebuild should too (generated fresh from the logo mark, see IMAGES.md).
- No footer `<footer>` element or address/copyright block was found in the parsed markup — the old theme doesn't appear to render one, or it's JS-injected. Nothing to carry across; rebuild adds a proper footer (NAP, hours, nav, social if any — none found on-site) from scratch.
- No social media links found anywhere on any of the five pages.
