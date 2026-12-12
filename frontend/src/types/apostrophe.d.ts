declare module "@apostrophecms/apostrophe-astro/lib/aposPageFetch.js" {
  import type { AposImageField } from "../utils/image";

  export interface AposPage {
    title?: string;
    type?: string;
    _url?: string;
    _children?: AposPage[];
    navbarLinks?: NavLink[];
    // Other
    [key: string]: unknown;
  }

  export interface AposAreaData {
    _edit?: boolean;
    items?: Array<Record<string, unknown>>;
    [key: string]: unknown;
  }

  export interface AposPiece {
    _id?: string;
    title?: string;
    slug?: string;
    type?: string;
    _url?: string;
    publishedAt?: string;
    description?: string;
    _image?: AposImageField;
    main?: AposAreaData;
    [key: string]: unknown;
  }

  export interface AposLink {
    label?: string;
    linkType?: string;
    _linkPage?: Array<{ _url?: string }> | { _url?: string };
    _linkFile?: Array<{ _url?: string }> | { _url?: string };
    linkUrl?: string;
    linkTarget?: string[];
    [key: string]: unknown;
  }

  export interface NavLink extends AposLink {
    id?: string;
    children?: NavLink[];
  }

  export interface AposSocialLink extends AposLink {
    icon: string;
  }

  export interface AposAbilityScore {
    label?: string;
    abbreviation?: string;
    score?: number;
  }

  export interface AposCharacter {
    level?: number;
    abilities?: Record<string, AposAbilityScore>;
  }

  export interface AposGlobal {
    character?: AposCharacter;
    siteTitle?: string;
    _logo?: Record<string, unknown>[];
    navLinks?: NavLink[];
    socialLinks?: AposSocialLink[];
    showSocialsInNavbar?: boolean;
    showSocialsInFooter?: boolean;
    footer?: AposAreaData;
    // Appearance
    theme?: string;
    headingFont?: string;
    bodyFont?: string;
    accentFont?: string;
    monoFont?: string;
    // SEO
    seoSiteCanonicalUrl: string;
    seoSocialProfiles: string;
    seoJsonLdOrganization: {
      name?: string;
      [key: string]: unknown;
    } | null;
    seoSiteDescription: string;
    seoSiteName: string;
    llmsTxtSelection: string;
    robotsTxtSelection: string;
    robotsAISelective: string[];
    // Other
    [key: string]: unknown;
  }

  export interface AposLocale {
    locale: string;
    label: string;
    homePageUrl: string;
    available?: boolean;
    current?: boolean;
    title?: string;
    direction?: string;
    _url?: string;
  }

  export interface AposData {
    page?: AposPage;
    home?: AposPage;
    global?: AposGlobal;
    locale?: string;
    i18n: AposLocale;
    localizations?: Array<AposLocale>;
    user?: Record<string, unknown> | null;
    query?: Record<string, unknown>;
    redirect?: boolean;
    url?: string;
    status?: number;
    notFound?: boolean;
    template?: string;
    aposResponseHeaders?: Headers;
    errorFetchingPage?: unknown;
    [key: string]: unknown;
  }

  export default function aposPageFetch(request: Request): Promise<AposData>;
}
