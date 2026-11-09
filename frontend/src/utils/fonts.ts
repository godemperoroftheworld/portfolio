export type FontFallback = "sans" | "mono";

const FALLBACK_VARS: Record<FontFallback, string> = {
  sans: "var(--font-fallback-sans)",
  mono: "var(--font-fallback-mono)",
};

function normalizeFontFamily(value?: string): string | undefined {
  const family = value?.trim().replace(/\s+/g, " ");
  return family || undefined;
}

export function getFontStack(
  family: string | undefined,
  fallback: FontFallback = "sans",
): string | undefined {
  const familyName = normalizeFontFamily(family)
    ?.replace(/[^A-Za-z0-9 '.-]/g, "")
    .trim();
  return familyName ? `"${familyName}", ${FALLBACK_VARS[fallback]}` : undefined;
}

// Google Fonts ignores weights a family does not provide.
const GOOGLE_FONT_WEIGHTS = "100;200;300;400;500;600;700;800;900";

export function getGoogleFontsHref(
  families: Array<string | undefined>,
): string | undefined {
  const seen = new Set<string>();
  const params: string[] = [];

  for (const family of families) {
    const normalized = normalizeFontFamily(family);
    if (!normalized) {
      continue;
    }

    const key = normalized.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);

    const encoded = encodeURIComponent(normalized).replaceAll("%20", "+");
    params.push(`family=${encoded}:wght@${GOOGLE_FONT_WEIGHTS}`);
  }

  return params.length
    ? `https://fonts.googleapis.com/css2?${params.join("&")}&display=swap`
    : undefined;
}
