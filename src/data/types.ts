export type CategoryId = 'sportsbooks' | 'predictions' | 'casino' | 'sweepstakes';
export type TemplateKey = 't1' | 't2' | 't3';

export const TEMPLATE_KEYS: TemplateKey[] = ['t1', 't2', 't3'];

/** Offer copy a brand can preset (Sportsbooks / Prediction Markets only). */
export interface OfferDefaults {
  eyebrow: string;
  line1: string;
  line2: string;
  sub: string;
  code: string;
  showPromo: boolean;
}

export interface Brand {
  name: string;
  logo?: string;
  /** Any CSS background (solid colour or gradient). */
  bg: string;
  text: string;
  accent: string;
  pillBg: string;
  pillText: string;
  /** Wordmark fallback, used only when a brand has no logo file. */
  w1: string;
  w2: string;
  w1c: string;
  w2c: string;
  ballTint?: string;
  promoLabelColor?: string;
  /** Light-background brand (dark text, dark pill, dark Covers logo). */
  darkWord?: boolean;
  /** Default phone screenshot for Banner + App Screen. */
  screen?: string;
  /** Offers the "Brand accent on hero text" option. */
  heroAccent?: boolean;
  /** Default promo code. */
  code?: string;
  /** Default T&Cs (structured categories); editors can change them per brand. */
  tcs?: string;
  defaults?: Partial<OfferDefaults>;
  logoScale?: number;
  ownPill?: boolean;
  pillEdge?: string;
  /** SBR: background photo (basketball | football | stars). */
  bgImg?: string;
  /** SBR: colour the background photo is tinted to. */
  tint?: string;
  /** SBR: main brand colour (pill band, background fallback). */
  brand?: string;
  /** SBR: black overlay strength on the tinted photo (0–1). */
  dark?: number;
}

export interface Ball {
  name: string;
  src: string;
  /** Visual scale inside its box (1 = contain). */
  scale?: number;
  /** Keep original colours, skip the brand tint. */
  notint?: boolean;
}

/** Banner + App phone screen options, per brand (from the Mobile Screenshot tool). */
export interface PhoneOpts {
  statusBar: boolean;
  /** Status bar colour: match the screenshot's top edge, or black / white. */
  barMode: 'auto' | 'dark' | 'light';
  time: string;
  homeInd: boolean;
  /** Screenshot width as % of the screen (100–160). */
  zoom: number;
  /** Vertical shift as % of the screen height. */
  pos: number;
}

export const DEFAULT_PHONE: PhoneOpts = { statusBar: false, barMode: 'auto', time: '9:41', homeInd: false, zoom: 100, pos: 0 };

/** Editable state of one template card. */
export interface TemplateState {
  book: string;
  /** Casino / Sweepstakes single offer text. */
  amount: string;
  offer: string;
  brandText: Record<string, { amount?: string; offer?: string }>;
  screenByBrand: Record<string, string>;
  /** Banner + App: status bar, home indicator and fit of the phone screenshot, per brand. */
  phoneByBrand: Record<string, PhoneOpts>;
  /** Structured categories: editor's T&Cs per brand, replacing the brand's own. */
  tcsByBrand: Record<string, string>;
  promoLabel: string;
  code: string;
  /** Casino / Sweepstakes free-text T&Cs. */
  tcs: string;
  /** T&Cs size bump in steps of TCS_STEP (0 = design size, up to TCS_MAX_STEP). Shared by every template and brand. */
  tcsStep: number;
  eyebrow: string;
  line1: string;
  line2: string;
  sub: string;
  stateNote: string;
  heroAccentOn: boolean;
  showPromo: boolean;
  showOverlay: boolean;
  /** SBR: arrow + phone code overlay on Banner + App Screen. */
  showArrow: boolean;
  showCovers: boolean;
  ballTop: string;
  ballBottom: string;
  /** SI sport background id. */
  sport: string;
  /** SI "No Logo" mode: brand name as text. */
  textLogo: boolean;
  arrowX: number;
  arrowY: number;
  arrowFlipV: boolean;
  ballTopDX: number;
  ballTopDY: number;
  ballBottomDX: number;
  ballBottomDY: number;
  bgC: string | null;
  textC: string | null;
  accentC: string | null;
  pillBgC: string | null;
  pillTextC: string | null;
  ballColorC: string | null;
  logoOv: string | null;
  ballTopOv: string | null;
  ballBottomOv: string | null;
}

export type Templates = Record<TemplateKey, TemplateState>;
