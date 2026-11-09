declare module 'apostrophe' {
  // ---- Schema fields ----
  export type AposFieldType =
    | 'string'
    | 'boolean'
    | 'integer'
    | 'float'
    | 'slug'
    | 'url'
    | 'email'
    | 'password'
    | 'color'
    | 'range'
    | 'date'
    | 'time'
    | 'select'
    | 'checkboxes'
    | 'radio'
    | 'area'
    | 'array'
    | 'object'
    | 'relationship'
    | 'attachment'
    | 'video'
    | 'oembed'
    | 'group'
    | 'dateAndTime'
    | 'selectMultiple'
    | 'json'
    | (string & {}); // custom field types

  export interface AposFieldChoice {
    label: string;
    value: string | number | boolean | null;
    [key: string]: any;
  }

  export interface AposField {
    type: AposFieldType;
    label?: string;
    help?: string;
    htmlHelp?: string;
    required?: boolean;
    def?: unknown;
    readOnly?: boolean;
    if?: Record<string, unknown>;
    textarea?: boolean;
    min?: number;
    max?: number;
    pattern?: string;
    choices?: AposFieldChoice[] | string;
    options?: Record<string, any>;
    fields?: { add: Record<string, AposField>; [key: string]: any };
    titleField?: string;
    inline?: boolean;
    withType?: string;
    builders?: Record<string, unknown>;
    [key: string]: any;
  }

  export interface AposFieldsDefinition {
    add?: Record<string, AposField>;
    remove?: string[];
    group?: Record<string, { label: string; fields: string[] }>;
    arrange?: Array<{ name: string; label: string; fields: string[] }>;
  }

  export type AposFieldsDeclaration =
    | AposFieldsDefinition
    | ((
        self: AposModuleSelf,
        options: Record<string, any>
      ) => AposFieldsDefinition);

  export interface Apos {
    modules: Record<string, AposModuleSelf>;
    util: {
      log(...args: any[]): void;
      error(...args: any[]): void;
      warn(...args: any[]): void;
      slugify(s: string, options?: Record<string, unknown>): string;
      generateId(): string;
      [key: string]: any;
    };
    doc: any;
    page: any;
    task: any;
    template: any;
    http: any;
    db: any;
    launder: any;
    schema: any;
    i18n: any;
    [key: string]: any;
  }

  export type AposStyleFieldType =
    | 'select'
    | 'range'
    | 'boolean'
    | 'color'
    | 'box'
    | 'object'
    | 'string'
    | (string & {});

  export interface AposStyleFieldBase {
    label?: string;
    help?: string;
    def?: unknown;
    if?: Record<string, unknown>;
    preset?: string; // e.g. 'border', 'boxShadow'
    class?: boolean | string; // true: value is class; string: fixed class
    property?: string | string[]; // %key% is substituted
    unit?: string; // e.g. '%', 'px'
    valueTemplate?: string; // e.g. '%x% %y% %blur% %color%'
    customType?: string; // e.g. 'background'
    choices?: AposFieldChoice[];
    min?: number;
    max?: number;
    step?: number;
    fields?: AposStylesDefinition; // e.g. the `border` preset
    [key: string]: any;
  }

  export type AposStyleField = AposStyleFieldBase &
    ({ type: AposStyleFieldType } | { preset: string });

  export interface AposStylesDefinition {
    add?: Record<string, string | AposStyleField>;
    remove?: string[];
    group?: Record<string, { label: string; fields: string[] }>;
    arrange?: Array<{ name: string; label: string; fields: string[] }>;
    [key: string]: any;
  }

  // ---- Module definition ----
  export interface ModuleDefinition {
    extend?: string;
    improve?: string;
    options?: Record<string, any>;
    fields?: AposFieldsDeclaration;
    styles?: AposStylesDefinition;
    cascades?: string[];
    columns?: Record<string, any>;
    filters?: Record<string, any>;
    batchOperations?: Record<string, any>;
    icons?: Record<string, string>;
    [key: string]: unknown;
  }

  // ---- Entry point ----
  export interface AposConfig {
    root: ImportMeta | NodeJS.Module;
    shortName: string;
    baseUrl?: string;
    modules: Record<string, ModuleDefinition | Record<string, any>>;
    [key: string]: any;
  }

  export default function apostrophe(config: AposConfig): Promise<Apos>;
}
