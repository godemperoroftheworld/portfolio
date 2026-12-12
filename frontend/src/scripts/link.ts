import { LinkerLine } from "linkerline";
import { resolveColorToHex } from "@src/utils/theme.ts";

function useLink(query: string) {
  const primary = resolveColorToHex(
    getComputedStyle(document.documentElement).getPropertyValue(
      "--color-primary",
    ),
  );
  const sm = getComputedStyle(document.documentElement)
    .getPropertyValue("--breakpoint-sm")
    .trim();
  const lg = getComputedStyle(document.documentElement)
    .getPropertyValue("--breakpoint-lg")
    .trim();

  const lines: LinkerLine<unknown, unknown>[] = [];

  function clear() {
    lines.forEach((l) => l.remove());
    lines.length = 0;
  }

  function init() {
    clear();

    console.log("init");

    const cards = document.querySelectorAll(query);
    const isMobile = window.matchMedia(`not all and (min-width: ${sm})`);
    const isLarge = window.matchMedia(`(min-width: ${lg})`);

    for (let i = 0; i < cards.length - 1; ++i) {
      const card = cards[i];
      const nextCard = cards[i + 1];
      const line = new LinkerLine({
        start: card,
        end: nextCard,
        color: primary,
        dash: { animation: false, length: isMobile.matches ? 4 : 8, gap: 8 },
        path: "fluid",
        startSocket: {
          side: isLarge.matches ? (i % 2 === 0 ? "right" : "left") : "bottom",
        },
        endSocket: {
          side: "top",
        },
        size: 3,
        startPlug: "disc",
        endPlug: "behind",
      });
      lines.push(line);
    }
  }

  init();

  document.addEventListener("astro:before-swap", clear, { once: true });
  window.addEventListener("pagehide", clear, { once: true });
  window.addEventListener("resize", init);

  return {
    init,
    clear,
  };
}

export default useLink;
