interface ImportMetaEnv {
  readonly APOS_BUILD: string;
  readonly APOS_EXTERNAL_FRONT_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
