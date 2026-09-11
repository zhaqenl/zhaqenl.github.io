export default {
  name: "Sporadic Sciolisms",
  url: "https://zhaqenl.github.io",
  author: "Raymund Martinez",
  description:
    "Essays, excerpts, musings, and books kept by Raymund Martinez.",
  ogImage: "https://avatars0.githubusercontent.com/u/29517051",

  /* Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX". The old
     UA-121960562-1 property stopped processing hits in July 2023 and is not
     carried over. Leave this empty and no analytics tag is emitted at all;
     a placeholder tag would be worse than none. */
  ga4: "",

  /* Section order is the order of the colour ramp in log.css, and `key` is
     what binds a tab to its field colour. Essays lead: they are the longest
     thing here and the clearest evidence of how the author thinks, and until
     now they were the one section with no entry in this list. */
  tabs: [
    { key: "essays", label: "Essays", url: "/en/essays/" },
    { key: "excerpts", label: "Excerpts", url: "/en/excerpts/" },
    { key: "musings", label: "Musings", url: "/en/musings/" },
    { key: "books", label: "Books", url: "/en/books/" },
    { key: "about", label: "About", url: "/en/about/" },
  ],
};
