import type { ConsoleMessage, Page } from "@playwright/test";

/** Collects console errors, page errors and React hydration warnings. */
export function watchConsole(page: Page) {
  const problems: string[] = [];
  page.on("console", (msg: ConsoleMessage) => {
    const text = msg.text();
    if (msg.type() === "error" || /hydrat/i.test(text))
      problems.push(
        `[console.${msg.type()}] ${text}${msg.location().url ? ` (${msg.location().url})` : ""}`,
      );
  });
  page.on("pageerror", (err) => problems.push(`[pageerror] ${err.message}`));
  return problems;
}

/** Every `[data-site=…]` value referenced by any CSS rule loaded in the document. */
export async function scopesInCss(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const found = new Set<string>();
    const walk = (rules: CSSRuleList) => {
      for (const rule of Array.from(rules)) {
        const sel = (rule as CSSStyleRule).selectorText;
        if (sel) for (const m of sel.matchAll(/data-site="?([\w-]+)"?/g)) found.add(m[1]!);
        if ("cssRules" in rule) walk((rule as CSSGroupingRule).cssRules);
      }
    };
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        walk(sheet.cssRules);
      } catch {
        /* cross-origin sheet */
      }
    }
    return [...found].sort();
  });
}
