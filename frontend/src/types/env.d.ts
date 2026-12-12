interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "virtual:astro-icon" {
  const icons: Record<string, unknown>;
  export default icons;
}
