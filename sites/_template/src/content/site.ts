// All copy lives in src/content (typed). Components never hard-code text.
export const content = {
  nav: [{ label: "Home", path: "/" }],
  home: {
    eyebrow: "__NAME__",
    title: "A fictional company, waiting for its brief.",
    body: "Replace this with the real content from SITE.md. Keep copy here, typed, and out of components.",
    cta: { label: "Get in touch", path: "/" },
  },
  footer: {
    legal: "© __YEAR__ __NAME__. A fictional company.",
  },
} as const;
