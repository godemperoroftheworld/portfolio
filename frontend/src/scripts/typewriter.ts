const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

const TYPING_SPEED = 120; // WPM
const AVG_WORD_LENGTH = 5;
const MS_PER_CHAR = (60 * 1000) / (TYPING_SPEED * AVG_WORD_LENGTH);

function setTypewriterSteps(element: HTMLElement) {
  const text = element.textContent ?? "";
  const characterCount = [...segmenter.segment(text)].length;
  element.style.setProperty(
    "--typewriter-steps",
    String(Math.max(1, characterCount)),
  );
  element.style.setProperty(
    "--typewriter-duration",
    `${characterCount * MS_PER_CHAR}ms`,
  );
}

function setTypewriterWidth(element: HTMLElement) {
  const width = element.scrollWidth;
  element.style.setProperty("--typewriter-width", `${width}px`);
}

document.querySelectorAll<HTMLElement>(".animate-typewriter").forEach((el) => {
  setTypewriterSteps(el);
  setTypewriterWidth(el);
});
