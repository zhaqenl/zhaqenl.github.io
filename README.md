zhaqenl.github.io
=================

This repository contains the source of [https://zhaqenl.github.io](https://zhaqenl.github.io).

Writing lives in `en/src/` as plain Markdown. `excerpts.md`, `musings.md`, and
`books.md` are parsed into entries at build time, so adding an excerpt means
adding a bullet under its source heading and nothing else. Each entry's filing
date is the commit that introduced its line, read from `git blame`, so no date
is ever typed by hand.


Building
--------

Requires Node 20 or newer.

    npm install
    npm run build     # writes _site/
    npm run serve     # local preview with live reload

If you use Nixpkgs, run `nix-shell` first to get Node.

Every push to `master` is built and published to GitHub Pages by
`.github/workflows/build.yml`. Generated HTML is not committed.


Layout
------

    en/src/          Markdown sources. The only place prose lives.
    site/            Eleventy templates and data.
    static/css/      log.css, the site's only stylesheet.
    static/fonts/    Self-hosted Archivo, Faustina and Azeret Mono (SIL OFL).
    eleventy.config.js   Build config and the collection parsers.


Credits
-------

Banner and design notes are recorded in `DESIGN.md`.
