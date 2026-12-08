import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import markdownIt from "markdown-it";

const ROOT = import.meta.dirname;
const SRC = path.join(ROOT, "en", "src");

const md = markdownIt({ html: true, typographer: false });
const inline = (s) => md.renderInline(s.trim());
const block = (s) => md.render(s.trim());

/* The collections are authored as plain markdown so the author keeps editing
   the same files by hand. Everything below reads that markdown; nothing asks
   them to maintain a data file alongside it. */

const read = (name) => fs.readFileSync(path.join(SRC, name), "utf8");
const read2 = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

/* The old builder let authors wrap markdown in a raw <div>. markdown-it treats
   that as an HTML block and leaves the markdown inside it unparsed, which is
   why credits used to ship as literal brackets. Lift the update line out as
   metadata and re-render every remaining one-line div's contents. */
function unwrapDivs(text) {
  let updated = null;
  let body = text.replace(
    /<div class="center">\s*Last updated:\s*([^<]+?)\s*<\/div>/g,
    (_, date) => {
      updated = date.trim();
      return "";
    },
  );
  body = body.replace(
    /<div([^>]*)>[ \t]*([^\n<][^\n]*?)[ \t]*(?:<\/div>|<div>)/g,
    (whole, attrs, content) =>
      content.trim() ? `<p class="credit"${attrs}>${inline(content)}</p>` : whole,
  );
  return { updated, body };
}

/* Strip the leading setext title and the "Last updated" div. The date is real
   data, so it is returned rather than discarded. */
function stripHeader(text) {
  const body = text.replace(/^.*\n=+\n/, "");
  const dateMatch = body.match(/Last updated:\s*([^<\]]+?)\s*(?:<\/div>|\])/);
  return {
    updated: dateMatch ? dateMatch[1].trim() : null,
    body: body.replace(/<div class="center">[\s\S]*?<\/div>\s*/g, ""),
  };
}

/* When a card was filed is real, recorded data: it is the commit that added
   the line. git blame answers for the whole file in one call, so 115 cards
   cost one process, not 115. No git, no dates, and the cards simply omit
   them rather than showing a guess. */
const FILED_GB = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/* The collections carry an author-written "Last updated" line and the essays
   carry their own; both are real data in the author's own words, but they are
   written in a different date format from the blame dates beside them. Only
   the rendering is normalised, so every date in the record's data column reads
   the same way. An unparseable string is passed through untouched. */
/* en-GB writes September as "Sept"; every other month is three letters. */
const FILED = { format: (d) => FILED_GB.format(d).replace("Sept", "Sep") };

function filedFormat(text) {
  if (!text) return null;
  /* Parsed as UTC, because FILED formats in UTC: parsing "October 11, 2025"
     as local midnight and then formatting it in UTC reports 10 October. */
  const t = Date.parse(`${text} UTC`);
  return Number.isNaN(t) ? text : FILED.format(new Date(t));
}

function blameDates(rel) {
  try {
    const out = execFileSync("git", ["blame", "--line-porcelain", "--", rel], {
      cwd: ROOT,
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    });
    const dates = [];
    let time = null;
    for (const line of out.split("\n")) {
      if (line.startsWith("committer-time ")) time = Number(line.slice(15));
      else if (line.startsWith("\t"))
        dates.push(
          time ? { label: FILED.format(new Date(time * 1000)), time } : null,
        );
    }
    return dates;
  } catch {
    return [];
  }
}

/* Walks a collection file line by line so every bullet keeps the source line
   number blame is keyed on. */
function walk(raw, dates, grouped) {
  const lines = raw.split("\n");
  const sources = [];
  let group = grouped ? null : { name: null, cards: [] };
  if (!grouped) sources.push(group);
  let card = null;
  let accession = 0;

  const close = () => {
    if (!card || !group) return;
    const text = card.text.replace(/<br>/g, " ").trim();
    const d = dates[card.line - 1] || null;
    if (text)
      group.cards.push({
        text,
        html: inline(text),
        accession: ++accession,
        filed: d ? d.label : null,
        filedTime: d ? d.time : 0,
      });
    card = null;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (grouped && /^##### /.test(line)) {
      close();
      const name = line.slice(6).trim();
      /* The jump chip and the anchor id take the heading's plain text. It is
         derived from the rendered HTML rather than by unpicking markdown, so
         emphasis, code and links all reduce the same way; stripping only link
         syntax left `*The Mikado*` showing its asterisks. */
      const nameHtml = inline(name);
      const nameText = nameHtml
        .replace(/<[^>]+>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .trim();
      group = { name, nameText, nameHtml, cards: [] };
      sources.push(group);
      continue;
    }
    if (/^- /.test(line)) {
      close();
      card = { text: line.slice(2), line: i + 1 };
    } else if (card) {
      if (/^\s+\S/.test(line)) card.text += "\n" + line.trim();
      else if (line.trim() === "") card.text += "\n";
      else close();
    }
  }
  close();
  return { sources: sources.filter((g) => g.cards.length), total: accession };
}

/* Top-level bullets only. A continuation line is indented; a blank line does
   not end the bullet, another "- " at column zero does. */
function bullets(text) {
  const out = [];
  let current = null;
  for (const line of text.split("\n")) {
    if (/^- /.test(line)) {
      if (current) out.push(current);
      current = line.slice(2);
    } else if (current !== null) {
      if (/^\s+\S/.test(line)) current += "\n" + line.trim();
      else if (line.trim() === "") current += "\n";
      else {
        out.push(current);
        current = null;
      }
    }
  }
  if (current) out.push(current);
  return out.map((b) => b.replace(/<br>/g, " ").trim()).filter(Boolean);
}

function collection(file, grouped) {
  const raw = read(file);
  const meta = stripHeader(raw);
  const walked = walk(raw, blameDates(`en/src/${file}`), grouped);
  const intro = meta.body.split(grouped ? /^##### /m : /^- /m)[0].trim();
  /* "Last added" is the newest entry's own commit, so the banner and the date
     in the record's data column can never disagree. The author-written "Last
     updated" line is the fallback for when git cannot answer. */
  const newest = walked.sources
    .flatMap((g) => g.cards)
    .reduce((max, c) => (c.filedTime > max ? c.filedTime : max), 0);
  const updated = newest
    ? FILED.format(new Date(newest * 1000))
    : filedFormat(meta.updated);
  return { updated, intro, ...walked };
}

function excerpts() {
  const c = collection("excerpts.md", true);
  return { ...c, sources: c.sources };
}

function musings() {
  const c = collection("musings.md", false);
  return { ...c, cards: c.sources[0] ? c.sources[0].cards : [] };
}

function books() {
  const c = collection("books.md", false);
  const cards = (c.sources[0] ? c.sources[0].cards : []).map((card) => {
    const link = card.text.match(/^\[([\s\S]+?)\]\(([^)]+)\)$/);
    return link
      ? { ...card, title: link[1].replace(/\s+/g, " "), url: link[2] }
      : { ...card, title: card.text, url: null };
  });
  return { ...c, cards };
}

/* The remark in the margin is always one the author actually wrote; DESIGN.md
   forbids inventing marginalia. When a musing happens to share a significant
   word with the copied passage it is preferred, but do not mistake that for a
   reliable pairing: 22 aphorisms of five words each rarely overlap a single
   passage, and in practice this usually falls through to the newest musing.
   That fallback is the honest default, not a failure — the margin carries the
   keeper's latest remark, and the two hands on one leaf are the point.
   No musings, no margin: an empty margin is correct. */
const STOPWORDS = new Set(
  ("the a an and or but if of to in on at by for with from as is are was were " +
   "be been being not no nor so than that this these those it its they them " +
   "their there here when where which who whom what how why all any both each " +
   "more most other some such only own same too very can will just don now i " +
   "you he she we our your my me him her us do does did have has had would " +
   "should could may might must shall into over under again further then once " +
   "about against between through during before after above below up down out " +
   "off one two also upon shall").split(" "),
);

/* Crude suffix stripping, so "principles" can meet "principle". Good enough
   for matching aphorisms; not a stemmer worth the name.
   ponytail: naive suffix rules, swap in a real stemmer only if the musings
   corpus grows enough for the pairing to matter. */
const stem = (w) => w.replace(/(ings|ing|ies|ied|es|ed|ly|s)$/, "");

function significantWords(text) {
  return new Set(
    String(text)
      .toLowerCase()
      .replace(/<[^>]*>/g, " ")
      .replace(/[^a-z\s'-]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3 && !STOPWORDS.has(w))
      .map(stem),
  );
}

function answeringHand(passage, cards) {
  if (!cards || !cards.length) return null;
  if (!passage) return cards[cards.length - 1];
  const target = significantWords(passage);
  let best = null;
  let bestScore = 0;
  for (const card of cards) {
    let score = 0;
    for (const w of significantWords(card.text || card.html)) {
      if (target.has(w)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = card;
    }
  }
  return best || cards[cards.length - 1];
}

/* The newest accession is the site's opening moment, so it has to be true.
   It comes from the last commit that touched excerpts.md: the lines that
   commit added are the newest cards. When git cannot answer (a shallow
   checkout, an export), the caller says "from the collection" instead of
   claiming recency. */
function newestExcerpt(data) {
  const git = (args) =>
    execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();
  try {
    const commits = git([
      "log",
      "-2",
      "--format=%H",
      "--",
      "en/src/excerpts.md",
    ]).split("\n");
    if (commits.length < 2) return null;
    const diff = git([
      "diff",
      commits[1],
      commits[0],
      "--unified=0",
      "--",
      "en/src/excerpts.md",
    ]);
    const added = diff
      .split("\n")
      .filter((l) => /^\+- /.test(l))
      .map((l) => l.slice(3).trim());
    if (!added.length) return null;
    const needle = added[0].split(/\s+/).slice(0, 5).join(" ");
    for (const source of data.sources) {
      for (const card of source.cards) {
        if (card.html.includes(needle.replace(/[*_]/g, ""))) {
          return { ...card, source: source.name };
        }
      }
    }
    return null;
  } catch {
    return null;
  }
}

/* Not the essay's own code: shell or REPL prompt sessions ("$ ", ">>> "), and
   text diagrams, which carry none of the punctuation code is made of. */
const isShell = (b) => {
  const t = b.replace(/<[^>]+>/g, "");
  return /^(?:\$|&gt;&gt;&gt;) /m.test(t) || !/[(){}=:]/.test(t);
};

export default function (eleventyConfig) {
  /* static/css holds ~70 highlight.js themes the old builder shipped and
     nothing now references; copying the whole directory would deploy them. */
  eleventyConfig.addPassthroughCopy({
    "static/css/console.css": "static/css/console.css",
    "static/fonts": "static/fonts",
    "static/ico": "static/ico",
    "static/js": "static/js",
  });
  eleventyConfig.addPassthroughCopy({ pictures: "pictures" });

  eleventyConfig.addFilter("inline", inline);
  eleventyConfig.addFilter("block", block);

  const ex = excerpts();
  const mu = musings();
  const bk = books();
  const newest = newestExcerpt(ex);

  eleventyConfig.addGlobalData("excerpts", ex);
  eleventyConfig.addGlobalData("musings", mu);
  eleventyConfig.addGlobalData("books", bk);
  eleventyConfig.addGlobalData("newest", newest);
  eleventyConfig.addGlobalData(
    "answeringHand",
    answeringHand(newest && (newest.text || newest.html), mu.cards),
  );

  /* Essay order is the author's, from the existing home page listing. Titles
     and keywords come from the files themselves, never retyped here. */
  const essays = [
    "wordsearch",
    "clon",
    "forkbomb",
    "lambda",
    "permutations",
  ].map((slug) => {
    const raw = read(`${slug}.md`);
    const title = raw.slice(0, raw.indexOf("\n")).trim();
    const keywords = fs
      .readFileSync(path.join(SRC, `${slug}.md.dat`), "utf8")
      .trim();
    const { updated, body } = unwrapDivs(raw.replace(/^.*\n=+\n/, ""));
    const html = block(body);
    /* The index entry opens with the essay's own first paragraph, never a
       written-for-the-index summary. Tags are stripped so it can be clamped
       to a few lines in CSS rather than truncated here, which would cut the
       author's sentence mid-word. */
    const first = html.match(/<p>([\s\S]*?)<\/p>/);
    const lede = first ? first[1].replace(/<[^>]+>/g, "").trim() : null;
    /* The essay's own contents list moves to the margin, where the keeper's
       hand belongs on a long sheet. Only four of the five essays have one;
       the fifth simply gets no margin, which DESIGN.md says is correct. */
    const tocMatch = html.match(
      /<h2>\s*(?:<a name="[^"]*"><\/a>)?\s*Table of Contents\s*<\/h2>\s*(<ul>[\s\S]*?<\/ul>)\s*(?=<h2)/i,
    );
    const toc = tocMatch ? tocMatch[1] : null;
    const body2 = tocMatch ? html.replace(tocMatch[0], "") : html;
    /* The home opener shows the essay's own first code block, verbatim. */
    /* Untagged fences name no language; letting highlight.js guess paints
       (λa.a) as a comment, so they render as plain code instead. */
    const code = body2.replace(/<pre><code>/g, '<pre><code class="nohighlight">');
    /* The opener shows the essay's own first language-tagged code, skipping
       shell fences, prompt sessions and diagrams (see isShell). */
    const pre = (code.match(/<pre>[\s\S]*?<\/pre>/g) || []).find(
      (b) => /language-(?!(?:sh|bash|shell|console)\b)/.test(b) && !isShell(b),
    );
    const t = updated ? Date.parse(`${updated} UTC`) : NaN;
    return {
      slug,
      title,
      keywords,
      updated: filedFormat(updated),
      updatedTime: Number.isNaN(t) ? 0 : t,
      firstCode: pre || null,
      lede,
      toc,
      html: code,
    };
  });
  eleventyConfig.addGlobalData("essays", essays);

  /* The home page opens the most recently updated essay; a tie keeps the
     author's order, because reduce only replaces on a strictly newer date. */
  const featured = essays.reduce((a, e) => (e.updatedTime > a.updatedTime ? e : a));
  console.assert(
    essays.every((e) => e.updatedTime <= featured.updatedTime) &&
      essays.findIndex((e) => e.updatedTime === featured.updatedTime) === essays.indexOf(featured),
    "featured essay rule broken",
  );
  console.assert(!featured.firstCode || !isShell(featured.firstCode), "opener shows shell setup");
  eleventyConfig.addGlobalData("featured", featured);


  eleventyConfig.addGlobalData(
    "notFound",
    block(unwrapDivs(read2("src/404.md").replace(/^.*\n=+\n/, "")).body.replace(/^\*\*\*$/gm, "")),
  );

  const about = unwrapDivs(read("about.md").replace(/^.*\n=+\n/, "")).body;
  eleventyConfig.addGlobalData("about", {
    html: block(about.replace(/<br>\s*/g, "")),
    keywords: fs
      .readFileSync(path.join(SRC, "about.md.dat"), "utf8")
      .trim(),
  });

  /* One truthful line beside the wordmark. Every number is counted from the
     source files, never typed in. */
  eleventyConfig.addGlobalData("counts", {
    Essays: essays.length,
    Excerpts: ex.total,
    Musings: mu.cards.length,
    Books: bk.cards.length,
    About: null,
  });
  eleventyConfig.addGlobalData(
    "holding",
    `${essays.length} essays · ${ex.total} excerpts from ${ex.sources.length} sources · ` +
      `${mu.cards.length} musings · ${bk.cards.length} books`,
  );

  eleventyConfig.addWatchTarget("en/src/");
  eleventyConfig.addWatchTarget("site/");

  return {
    dir: {
      input: "site",
      includes: "_includes",
      output: "_site",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
