# CLAUDE.md, Website

Context for any AI assistant (or developer) working on this website. Read this before editing.

## What this is
The marketing website for Srikanth Kalyanasundaram's people advisory and transformation practice:
four practices, Campus (campus-to-corporate readiness), Respect (POSH and workplace dignity), Inspire
(leadership, mentoring, wellbeing) and Benefits (employee benefits advice for employers). Static HTML,
CSS and JavaScript. No framework, no build step, no dependencies. Live at **https://srikanthk.pages.dev**.

## File map
- `index.html`, home (hero from the Leadership Spotlight feature, LinkedIn recommendations)
- `program.html`, the Mindful Professional 360° curriculum
- `for-colleges.html`, conversion page for placement officers and deans
- `for-corporates.html`, conversion page for L&D and HR teams
- `posh.html`, POSH awareness and Internal Committee training for institutions
- `advisory.html`, one to one coaching and retained HR advisory
- `benefits.html`, employee benefits advisory for employers (advice only; states that no insurance is sold or arranged)
- `insights.html`, selected excerpts from his own LinkedIn writing
- `about.html`, founder profile
- `portfolio.html`, career history, frameworks, engagements, awards, session gallery
- `contact.html`, enquiry form (required consent checkbox) plus contact methods; posts to Web3Forms
- `thanks.html`, where Web3Forms returns visitors after an enquiry (`noindex`)
- `onepager.html`, print-first A4 leave-behind, source for `srikanth-kalyanasundaram-onepager.pdf`
- `privacy.html`, DPDP Act 2023 privacy notice; `terms.html`, terms of use and grievances
- `404.html`, not-found page; uses root-relative links because it is served at any path
- `css/style.css`, the single stylesheet; brand tokens and theme role tokens at the top
- `js/main.js`, mobile menu, nav dropdown, display settings, scroll reveal, form double-submit guard
- `googled2da2ffa5502e466.html` and the `google-site-verification` meta tag in `index.html`: Google Search
  Console ownership proof; never remove them
- `_headers`, Cloudflare Pages security and cache headers; `sitemap.xml`, `robots.txt`, `llms.txt`,
  `llms-full.txt` for search and AI; `<32 hex>.txt` is the IndexNow key
- `tools/` (never deployed): `launch.sh` deploys main, `apply-brand.py` applies a brand name,
  `build-llms.py` regenerates the llms files

## Shared header and footer
Duplicated verbatim in every page (no templating, by design). Change one, change all of them.
The header holds the "What we do" dropdown (`.nav-group` plus its handler in `js/main.js`), the
Book a Consultation button, and the display settings button and panel (`.a11y`). Each page also
has a small inline script in `<head>` that applies saved display settings before first paint; keep
it in every page or the wrong theme flashes. The footer carries Privacy, Terms and Grievances links.
`onepager.html` has no site header; its sheet is the `main` element.

## Theme and accessibility
- Brand tokens (`--ink`, `--ivory`, `--brass`, ...) never change. Role tokens (`--bg`, `--bg-2`,
  `--surface`, `--text`, `--band`, `--band-soft`) carry the theme. Use role tokens in new CSS;
  hard-coded colours break dark mode.
- Dark mode follows `prefers-color-scheme` unless the visitor picks one (`data-theme` on `<html>`).
  Text size is `data-text` (rem based, so keep font sizes in rem). Reduced motion is `data-motion`.
- Settings live in `localStorage` key `sk-display`, in the visitor's browser only.
- Contrast was checked to WCAG AA 4.5:1 for every text and surface pair in both themes. `--brass-deep`
  was darkened to `#7d5c27` for that reason; re-check if you touch colours.

## Deploy
Cloudflare Pages project `srikanthk` (account of ajithsri3103@gmail.com). **It IS Git-connected**
(since 28 September 2026): every push to `main` publishes the raw repo root to production with no build
step, which includes this file, `README.md` and `tools/`. So **after every merge to `main`, run
`tools/launch.sh` straight away**; it publishes a clean copy over the automatic one. (Found on
4 November 2026, when merging PR #11 put the site and these notes live early.) The script copies the
site without the Markdown notes, `tools/`, `.claude/` and `.wrangler`, deploys it, checks the live pages
and pings IndexNow:
```bash
tools/launch.sh              # deploy main as it is
tools/launch.sh "<Brand>"    # apply a brand through a PR first; only once its trade mark is filed
```
Never run wrangler inside the repo: it writes `.wrangler/`, which once got uploaded as public assets
(`.wrangler/` is now in `.gitignore`). Canonical URLs, the sitemap and JSON-LD all use
`https://srikanthk.pages.dev/` with extensionless paths (`/about`); Cloudflare redirects `about.html` to `/about`.

Keep the repo to a single `main` branch: branch, merge the PR, delete the branch.

## Brand name
The practice will carry a brand name once its trade mark application is filed. Until then the site is
under Srikanth's own name, and **the brand name must not appear anywhere in this public repo** (files,
commit messages, PR text). `tools/apply-brand.py "<Brand>" .` applies it in one pass (header, footer,
practice names, titles, structured data, FAQ, one-pager) and fails loudly if any page has drifted;
`tools/launch.sh "<Brand>"` wraps it in a PR and deploys.

## Hard rules (do not break these)
1. **No fabricated claims.** No statistics, placement percentages, counts of people trained, PhD or
   "Dr." title, or "India's first" claims unless the family confirms they are real and documented.
2. **No em dashes.** The owner's stated preference, in visible copy and code comments.
3. **Lead with outcomes and credibility, not mindfulness.** Mindfulness is a supporting benefit.
4. **Keep it honest about AI.** "Human-led, AI-augmented," never "AI cannot do this."
5. **Testimonials are verbatim and dated.** Home page quotes come from his public LinkedIn
   recommendations (linkedin.com/in/campus2corporate). Do not edit their wording.
6. **Do not publish the Markdown notes.** They are for maintainers only; the deploy step excludes `*.md`.

## SEO and AI search
- Every indexable page has a title under about 65 characters, a description under 160, matching Open Graph
  and Twitter tags, a canonical URL, `hreflang` en-IN and x-default, `lang="en-IN"` and `og:locale` en_IN.
- Structured data (JSON-LD): Person and ProfessionalService (with the four practices as offer catalogues)
  on the home page, ProfilePage on About, Service on each service page, BreadcrumbList on inner pages,
  ContactPage, and FAQPage on the home and benefits pages. FAQ JSON-LD must match the visible FAQ text
  word for word; edit both together.
- `robots.txt` welcomes search and AI crawlers by name; `/thanks` is excluded and `noindex`.
- `llms.txt` (summary) and `llms-full.txt` (text of every public page) are for AI assistants. They are
  generated: run `python3 -I tools/build-llms.py .` after editing page text.
- The `<32 hex>.txt` file at the root is the IndexNow key; `tools/launch.sh` pings IndexNow after deploys.
- Google Search Console (owner ajithsri3103@gmail.com, verified 5 November 2026 by the meta tag) and Bing
  Webmaster Tools (imported from Search Console) both have the site and `sitemap.xml`.

## Contact form
The form posts to Web3Forms (`https://api.web3forms.com/submit`), a form-to-email service on the free plan
(250 submissions a month). The public `access_key` hidden input in `contact.html` is a placeholder
(`WEB3FORMS_ACCESS_KEY_PLACEHOLDER`) until the key is created; `tools/set-form-key.sh <key>` swaps it in through
a PR. With JavaScript, `js/main.js` posts the form to that endpoint with a 15 s timeout; `success: true` in the
JSON reply sends the visitor to `/thanks`. **While the key is still the placeholder, or if the service fails or
is slow, the visitor's text is kept and three ways to email it appear: "Open in my email app" (mailto), "Open in
Gmail" (a mail.google.com compose link, which works with no mail app) and "Copy message".** The Email row on the
page also gets a Copy button. (A plain mailto link does nothing on a computer with no mail app set up; that was
half of the "email not working" complaint on 16 December 2026.) Without JavaScript the form posts to the same
endpoint and Web3Forms redirects to `/thanks` via the `redirect` hidden input; with the placeholder that no-JS
path shows a Web3Forms error page, so set the key soon. `subject`, `from_name` and `redirect` are hidden inputs;
`botcheck` is the spam honeypot. Web3Forms keeps submission data for up to three years by default (see
https://web3forms.com/privacy), and the privacy notice names Web3Forms and Gmail as the services that
handle enquiries. Web3Forms refuses calls that are not from a browser, so the only real test is a submit from
the live page (a curl returns 403).

History: the form used FormSubmit (formsubmit.co) until 4 December 2026. FormSubmit was down with HTTP 522 from
3 to at least 10 November 2026, and on 16 December 2026 its endpoint accepted the connection but never answered a
POST (30 s and 75 s timeouts), and nobody ever clicked its "Activate Form" email, so the live form only ever showed
the email fallback.

## Design system
- Colours: `--ink` navy `#14202e`, `--ivory` `#f7f4ec`, `--brass` accent `#b5893f`, plus greys.
- Type: Fraunces for headings, Inter for body, from Google Fonts.
- Radius 4px, restrained shadows. The feel is an established consultancy, not a startup.
- Layout helpers: `.wrap`, `.section-dark`, `.section-paper`, `.split`, `.grid-3`, `.card`, `.aud`,
  `.steps`, `.prose` (legal pages). Reuse these rather than inventing new patterns.

## Current status (24 November 2026)
**Live since 4 November 2026** at https://srikanthk.pages.dev, under his own name: the four practices,
his founder bio, the Employee Benefits page, the contact form with its email fallback (PR #12), a compliance
pass and a full SEO and AI-search pass. GitHub Pages is off.
- The site went live two days early because the Pages project is Git-connected (see Deploy). On 12 November
  a raw push to `main` again exposed `CLAUDE.md`, `README.md` and `tools/`; a later `tools/launch.sh` fixed
  it (checked 23 November: those paths return 404).
- Search Console and Bing have the site and its sitemap (see SEO and AI search).
- Contact form history: it used FormSubmit, which was down 3 to 10 November; it moved to Web3Forms on
  4 December 2026 (see that entry below).
- Brand: chosen on 17 November; it goes on the site with `tools/launch.sh "<Brand>"` once the trade mark
  application is filed (not filed yet). The name stays out of this public repo until then.
- The AI readiness-check chatbot is a separate private project (backed up to a private GitHub repo on
  21 November). It is not linked from this site until the owner approves it.

**24 November 2026, legal and accessibility pass (PR #14):** privacy notice (history: FormSubmit kept submissions 30 days, replaced by Web3Forms on 4 December 2026;
security, deleting your data, adults-only form and college-shared student data), terms (credits for photos, the
Leadership Spotlight cover and the AI illustrations; cancellation and refunds per written proposal; a named grievance
officer, which the footer "Grievances" link now opens), contact-form consent text, claims reworded ("two decades in HR",
"about half" with the 54.8% source, "Recent campus engagements", pilot FAQ), WCAG AA contrast and heading fixes (axe: 0
violations on 15 pages). `tools/launch.sh` no longer publishes `brag-output/` and `docs/`. Open questions for the owner:
the brag video (domain srikanthconsulting.in is unregistered), award issuers and years, certificate issuer names, the
AICTE 12.5 lakh source, photo consent, the music licence, the AI image tool's terms.

**24 November 2026, the owner's answers (PR #16):** awards now come from his own list, each with its issuer and
year where he gave one (nine; the old World HR Summit, Chairman's, safety and Laureate Assembly lines were not on his
list and were dropped); certificate issuers named (Happiitude with the Berkeley Well-Being Institute, California;
National Institute of Skill Training, New Delhi); his employer's name is no longer used anywhere ("I cannot use
anywhere my company name"); Aarambh removed too (his second reply: it was built at his employer). He wants the contact form activated only after the brand is filed (it is
tied to the email address, so the brand does not need a new activation); 2-Step Verification is on for the business
Gmail; payment terms are no advance or 50% advance, balance on completion, no automatic refund (the site promises none).

**4 December 2026, contact form moved to Web3Forms:** `contact.html` now posts to
`https://api.web3forms.com/submit` with the hidden fields `access_key`, `subject`, `from_name`, `redirect`
and a `botcheck` honeypot; `js/main.js` posts the same form with `fetch`, treats `success: true` as success
and keeps the 15 s timeout and prefilled-email fallback. `privacy.html` (and the generated `llms-full.txt`)
now describe Web3Forms and its up-to-three-year default retention;
`README.md`, this file and `tools/launch.sh` are updated. **The access key is a placeholder**
(`WEB3FORMS_ACCESS_KEY_PLACEHOLDER`) until it is created:
1. Create a free access key at https://web3forms.com/ using the business inbox (mtmdselflove@gmail.com).
2. Open the confirmation email Web3Forms sends there and confirm the address.
3. Run `tools/set-form-key.sh <key>` (it swaps the key into `contact.html` through a PR; the key is public by design).
4. Merge, run `tools/launch.sh`, then send one test enquiry from the live page and check it reaches the inbox.

**16 December 2026, form fix:** FormSubmit's server never answered a POST (see Contact form), so the live form only ever
showed the email fallback. `js/main.js` now skips the network call while the key is a placeholder and shows the email
options at once, and the fallback gained "Open in Gmail" and "Copy message" (a mailto link alone does nothing without a
mail app). The Web3Forms key is still needed: Appa creates it with the business inbox (the key mail goes to
mtmdselflove@gmail.com, which Ajith cannot read).

## Pending
1. **Create the Web3Forms access key:** at https://web3forms.com/ using mtmdselflove@gmail.com, confirm
   the email, then run `tools/set-form-key.sh <key>`, merge, run `tools/launch.sh`, and send one test enquiry
   from the live page to check it arrives. Until then visitors get the email options only.
2. **Search Console:** add mtmdselflove@gmail.com as an owner (Settings, Users and permissions), if not done.
   Keep the verification meta tag in `index.html` and `googled2da2ffa5502e466.html`.
3. **Google Business Profile** (the owner's own step, signed in as mtmdselflove@gmail.com): finish
   Google's verification.
4. **Brand name** once the trade mark application is filed: `tools/launch.sh "<Brand>"`.
5. **Employment terms.** Employer name and Aarambh removed 24 November (his replies). Confirmed: POSH (ISTD) certificate
   held, Institute of Directors Life Member, Certified ESG Professional (IOD), LinkedIn recommendations still public.
   Still open: AICTE 12.5 lakh source; college OK for the session photos (he will ask each placement officer).
6. **The repo is public**, so this file and its history can be read by anyone. GitHub Pages is off
   (4 Nov); consider making the repo private.
7. **Testimonials** for the college and corporate pages: add real, named, dated quotes after the first
   pilots.
8. **Calendar link.** The "Book a 15 minute intro call" buttons point at `contact.html`; swap the `href`
   once a free Cal.com or Calendly link exists.
9. **Optional:** a domain and a domain email (needs the owner's go-ahead; paid). The project is already
   Git-connected (see Deploy); a build step that copies only the site (excluding `*.md`, `tools/`,
   `.claude/`) would make the automatic deploys safe and `launch.sh` unnecessary after merges.
