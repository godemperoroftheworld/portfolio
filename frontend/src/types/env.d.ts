interface ImportMetaEnv {
  readonly APOS_BUILD: string;
  readonly PUBLIC_MAPTILER_STYLE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "virtual:astro-icon" {
  const icons: Record<string, unknown>;
  export default icons;
}
