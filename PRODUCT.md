# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

**Eleventy 3** (`@11ty/eleventy`, ESM, `eleventy.config.js`), building Nunjucks templates in `site/` from the Markdown in `en/src/` into `_site`. `npm run build` builds, `npm run serve` runs the dev server with hot reload. Deployed by GitHub Actions (`.github/workflows/build.yml`), which needs full git history because the config reads filing dates from `git blame`.

This replaced the previous toolchain: `emem`, a Java jar at `~/bin/emem.jar` driven by the root and `en/` Makefiles, which inlined all CSS into every generated page. The user had marked that toolchain open to replacement and delegated the choice; Eleventy is the choice, and it is built. The Makefiles, the `skeleton` template, and the generated `en/*/index.html` files are deleted.

Generated HTML is still not a place to edit. Changes belong in `en/src/*.md` for content, `site/` for templates, and `static/css/log.css` for styling.

## Users

The primary visitor is someone **sizing up the author**: a recruiter, a prospective collaborator, or a peer who wants to know how Raymund Martinez thinks before deciding whether to collaborate or take the work seriously.

The About page and the writing are read together as one artifact. A visitor forming a judgment moves between an essay, the Excerpts, and the Musings; no single page carries the impression alone.

## Product Purpose

A personal site that shows how its author thinks, by publishing the two things that reveal it: technical essays they wrote, and the passages and observations they collect. Success is a visitor coming away with an accurate and favorable read on the author's mind, not pageviews or subscriptions.

## Positioning

Two registers on one site that most personal sites keep apart. There is the engineer writing careful explanations of Word Search in Python, Clon, the forkbomb, lambda calculus, and backtracking permutations. There is the collector keeping a commonplace book of Excerpts from named thinkers, original Musings, and a Books list. Neither half is a blog in the chronological sense. The Excerpts and Musings pages are living documents that grow by accretion and carry a "Last updated" date rather than a post stream.

The current title, Sporadic Sciolisms, names a posture of self-deprecation (sciolism is the pretense of knowledge), but the user has marked both the name and that posture as replaceable. The durable part of the positioning is the two-register structure and the accretion model, not the framing the name currently carries.

## Operating Context

- The site is a GitHub Pages user site at `https://zhaqenl.github.io`, source public at `github.com/zhaqenl/zhaqenl.github.io`.
- The root `index.html` is a meta-refresh redirect into `/en/`. The language segment exists so other languages can be added later.
- Content lives in `en/src/*.md` and is still authored by hand as plain Markdown. Each article has a sibling `.md.dat` file holding its keywords, which the build still reads. Apart from those keyword files, the build parses the Markdown directly; the author maintains no separate data file.
- Building requires Node and `npm install`. `default.nix` has been updated to match, providing a `nodejs_22` shell.
- Entry dates and section counts are derived at build time, never hand-maintained: dates come from `git blame` on the source line, counts from the parsed sources.
- Sections: the home index (newest entries across the collections), an Essays index at `/en/essays/`, Excerpts, Musings, Books, About.
- Updating is sporadic and driven by the author. Recent commits are additions and removals of individual excerpts, not redesigns.

## Capabilities and Constraints

- Static pages only. No search, no comments, no feed, no interactivity beyond links and syntax highlighting.
- Code blocks are highlighted client-side by `highlight.js` (`static/js/highlight.pack.js`). Besides the live `log.css`, 67 unused highlight theme stylesheets the old builder shipped still sit in `static/css/`, alongside `catalog.css` from a rejected design direction. All of that is dead weight awaiting cleanup.
- Styling is now a linked stylesheet (`static/css/log.css`) using CSS custom properties, with responsive breakpoints. There is no dark mode; the site has one light-on-bone reading surface and one dark structural ground, not a theme toggle.
- **Fixed:** the `/en/` language path structure. Future languages depend on it.
- **Fixed:** static output only. Whatever builds this site must emit plain static files that GitHub Pages can serve.
- **Fixed:** analytics coverage is wanted, and the mechanism is built but unfilled. `site/_data/site.js` carries a `ga4` field; when it holds a `G-` measurement ID the tag ships on every page, and while it is empty no analytics tag is emitted at all. The old Universal Analytics property (`UA-121960562-1`) stopped processing hits in July 2023 and was deliberately not carried over. **Outstanding:** the author has not yet supplied the GA4 ID. Do not ship a placeholder.
- **Open:** the site name "Sporadic Sciolisms", the dropped epigraph ("Enhancing an inherently flawed object is stacking books on top of a ball in hopes of achieving a flat top"), and the author's voice are all still replaceable. The rebuild shipped under the existing name with the epigraph removed, but the author confirmed that none of the three is yet a binding identity constraint. Shipping is not a decision here; ask before treating any of them as settled.
- **Settled:** licensing is a deliberate two-part arrangement. `LICENSE.md` places the site's code under **MIT** (copyright Raymund Martinez, 2018). The colophon places the written work in the **public domain under CC0 1.0**, with the badge at `pictures/cc0-88x31.png`. Both notices are intentional and must be preserved accurately. Future work may state this split truthfully, but must not extend either licence to cover the other's scope.

## Brand Commitments

The author's name, Raymund Martinez, and the contact and profile links on About (email, GitHub, GitLab) are real and must be preserved accurately.

Voice is **not** a binding commitment. Described factually so future work knows what it is replacing: the existing copy is first person, dry, compressed, and self-deprecating about expertise, with Musings as one- or two-line aphorisms and no marketing register anywhere. The user marked that register as open along with the name and epigraph. Do not treat it as a rule; ask before choosing a voice for new work.

No logo or illustrated mark exists. The site's typographic wordmark, colour ramp, and type roles are design decisions and live in DESIGN.md, not here; they are not brand commitments that bind a future redesign.

## Evidence on Hand

Real, usable content already in the repository:

- Five long-form technical essays in `en/src/`: `wordsearch.md` (~713 lines), `lambda.md` (~359), `clon.md` (~300), `permutations.md` (~171), `forkbomb.md` (~54). All contain real code and prose.
- `excerpts.md` (~729 lines): passages grouped under named attributions, alphabetized by source. Last updated October 11, 2025.
- `musings.md` (~83 lines): the author's own aphorisms. Last updated July 14, 2023.
- `books.md`: a real recommendation list with outbound links. Last updated October 14, 2022.
- Images in `pictures/`, referenced from the Markdown sources and shipped by the build: `mon_stylish.jpeg` (a photo of the author, on About), and the essay figures `clon.jpg`, `forkbomb.png`, `grid.jpg`, and `half-lambda.png`.
- `wood-sun.png` (the former home banner) and `sbarro_polo.jpg` and `mon.jpg` remain in `pictures/` but nothing in the current build references them.

Conditional attribution obligation: `wood-sun.png` is by arg81 via wallhaven (`https://whvn.cc/672937`). The rebuilt home page dropped the banner, so no credit line is owed today. Any work that reintroduces that image owes the credit again.

Absences future work must not invent: there are no testimonials, no readership or traffic figures, no named employer or clients, no case studies, no project screenshots, and no press. The author's day job is described only as "software engineer," and their stated current interest is endocrinology.

## Product Principles

1. **The writing is the evidence.** A visitor judging the author should meet real prose and real code as fast as possible. Anything that delays that is decoration.
2. **Two registers, one person.** The technical essays and the collected excerpts must feel like they belong to the same mind. Do not wall them off into separate visual worlds.
3. **Collections accrete, they do not stream.** Excerpts, Musings, and Books are living documents with an updated date. Never reshape them into a dated post feed.
4. **No claims the content does not back.** There are no testimonials, metrics, clients, or press, and the author declined to make the current framing binding. Credibility here comes from the writing being good, never from asserted authority.
5. **Content survives the toolchain.** The Markdown in `en/src/` and the `/en/` URLs outlive whatever builds them. A pipeline change must not cost content or break links.
