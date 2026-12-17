import {
  doc,
  getDoc,
  serverTimestamp,
  writeBatch,
  deleteDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import {
  DEFAULT_GLOBAL_SEO_SETTINGS,
  BASE_DEFAULT_PAGES_BY_ID,
  clampText,
  sanitizeBaseUrl,
  sanitizeHttpOrRelativeUrl,
  normalizeRoutePath,
  type SeoGlobalSettings,
  type SeoPageConfig,
  type SeoSchemaType,
  type SeoChangeFreq,
  type SeoFaqItem,
  type SitelinkItem,
} from '../data/seoDefaults';

const ALLOWED_SCHEMA_TYPES: SeoSchemaType[] = [
  'WebPage',
  'SoftwareApplication',
  'ContactPage',
  'FAQPage',
  'TechArticle',
  'AboutPage',
  'Product',
  'CollectionPage',
];

const ALLOWED_CHANGE_FREQS: SeoChangeFreq[] = [
  'always',
  'hourly',
  'daily',
  'weekly',
  'monthly',
  'yearly',
  'never',
];

export interface IndexNowStatus {
  submittedAt: string;
  ok: boolean;
  statusCode: number | null;
  urlCount: number;
  endpoint: string;
  message: string;
  sampleUrls?: string[];
}

export interface SeoDiagnostics {
  baseUrl: string;
  indexNowKey: string;
  indexNowKeyLocation: string;
  lastIndexNowStatus: IndexNowStatus | null;
  endpoints: {
    sitemapIndex: string;
    sitemapPages: string;
    sitemapProducts: string;
    sitemapGuides: string;
    sitemapLegal: string;
    robotsTxt: string;
    llmsTxt: string;
    llmsFullTxt: string;
    nlwebManifest: string;
    nlwebAsk: string;
    mcpEndpoint: string;
  };
  counts: {
    core: number;
    pillar: number;
    help: number;
    legal: number;
  };
}

export interface LiveSeoState {
  global: SeoGlobalSettings;
  overridesById: Record<string, SeoPageConfig>;
  loadedFromFirestore: boolean;
}

export function sanitizePagePayload(
  raw: SeoPageConfig,
  updatedBy: string
): Omit<SeoPageConfig, ''> & { updatedBy: string } {
  const safeSchemaType = ALLOWED_SCHEMA_TYPES.includes(raw.schemaType)
    ? raw.schemaType
    : 'WebPage';
  const safeFreq = ALLOWED_CHANGE_FREQS.includes(raw.sitemapChangefreq)
    ? raw.sitemapChangefreq
    : 'weekly';
  const safeOgType =
    raw.ogType === 'article' || raw.ogType === 'product' ? raw.ogType : 'website';
  const safeTwitterCard =
    raw.twitterCard === 'summary' ? 'summary' : 'summary_large_image';

  const cleanFaqs: SeoFaqItem[] = (Array.isArray(raw.customFaqs) ? raw.customFaqs : [])
    .filter((f) => f && (f.question?.trim() || f.answer?.trim()))
    .slice(0, 15)
    .map((f) => ({
      question: clampText(f.question, 300),
      answer: clampText(f.answer, 1200),
    }));

  const safeCategory =
    raw.category === 'pillar' || raw.category === 'help' || raw.category === 'legal'
      ? raw.category
      : 'core';

  return {
    pageId: clampText(raw.pageId.replace(/[^a-zA-Z0-9_-]/g, '-'), 128),
    path: clampText(raw.path || '/', 256),
    category: safeCategory,
    label: clampText(raw.label || raw.title || raw.path, 160),
    title: clampText(raw.title || raw.label || 'UpsellityAI', 160),
    description: clampText(raw.description || '', 500),
    keywords: clampText(raw.keywords || '', 1000),
    canonicalOverride: clampText(sanitizeHttpOrRelativeUrl(raw.canonicalOverride || ''), 300),
    robots: clampText(raw.robots || 'index, follow', 160),
    h1Override: clampText(raw.h1Override || '', 220),
    geoDirectAnswer: clampText(raw.geoDirectAnswer || '', 2000),
    ogTitle: clampText(raw.ogTitle || raw.title || '', 160),
    ogDescription: clampText(raw.ogDescription || raw.description || '', 500),
    ogType: safeOgType,
    ogImage: clampText(sanitizeHttpOrRelativeUrl(raw.ogImage || ''), 400),
    ogImageAlt: clampText(raw.ogImageAlt || raw.title || '', 200),
    twitterCard: safeTwitterCard,
    twitterTitle: clampText(raw.twitterTitle || raw.ogTitle || raw.title || '', 160),
    twitterDescription: clampText(
      raw.twitterDescription || raw.ogDescription || raw.description || '',
      500
    ),
    twitterImage: clampText(sanitizeHttpOrRelativeUrl(raw.twitterImage || ''), 400),
    schemaType: safeSchemaType,
    schemaPrice: clampText(raw.schemaPrice || '', 32),
    schemaPriceCurrency: clampText(raw.schemaPriceCurrency || 'USD', 8),
    customFaqs: cleanFaqs,
    includeInSitemap: Boolean(raw.includeInSitemap),
    sitemapPriority: clampText(raw.sitemapPriority || '0.8', 8),
    sitemapChangefreq: safeFreq,
    includeInSitelinks: Boolean(raw.includeInSitelinks),
    updatedBy: clampText(updatedBy, 200),
  };
}

export function sanitizeGlobalPayload(
  raw: SeoGlobalSettings,
  updatedBy: string
): SeoGlobalSettings & { updatedBy: string } {
  const safeBase = clampText(sanitizeBaseUrl(raw.canonicalBaseUrl), 200);
  const safeSameAs = (Array.isArray(raw.sameAs) ? raw.sameAs : [])
    .map((u) => sanitizeHttpOrRelativeUrl(u))
    .filter((u) => /^https?:\/\//i.test(u))
    .slice(0, 10)
    .map((u) => clampText(u, 300));

  const safeSitelinks: SitelinkItem[] = (Array.isArray(raw.sitelinks) ? raw.sitelinks : [])
    .filter((s) => s && s.name?.trim() && s.path?.trim())
    .slice(0, 20)
    .map((s, idx) => ({
      name: clampText(s.name, 80),
      path: clampText(s.path.startsWith('/') ? s.path : `/${s.path}`, 200),
      enabled: Boolean(s.enabled),
      order: idx + 1,
    }));

  return {
    siteName: clampText(raw.siteName || 'UpsellityAI', 120),
    canonicalBaseUrl: safeBase,
    organizationName: clampText(raw.organizationName || 'UpsellityAI', 120),
    organizationDescription: clampText(raw.organizationDescription || '', 600),
    contactEmail: clampText(raw.contactEmail || 'connect@upsellity.com', 160),
    logoUrl: clampText(
      sanitizeHttpOrRelativeUrl(raw.logoUrl) || `${safeBase}/favicon.svg`,
      300
    ),
    defaultOgImage: clampText(
      sanitizeHttpOrRelativeUrl(raw.defaultOgImage) || `${safeBase}/og-image.jpg`,
      300
    ),
    twitterHandle: clampText(raw.twitterHandle || '', 64),
    googleSiteVerification: clampText(raw.googleSiteVerification || '', 200),
    bingSiteVerification: clampText(raw.bingSiteVerification || '', 200),
    customLlmsIntro: clampText(raw.customLlmsIntro || '', 2000),
    sameAs: safeSameAs,
    sitelinks: safeSitelinks,
    updatedBy: clampText(updatedBy, 200),
  };
}

export async function fetchLiveSeoData(): Promise<LiveSeoState> {
  const result: LiveSeoState = {
    global: { ...DEFAULT_GLOBAL_SEO_SETTINGS },
    overridesById: {},
    loadedFromFirestore: false,
  };

  try {
    const [globalSnap, manifestSnap] = await Promise.all([
      getDoc(doc(db, 'seo_settings', 'global')),
      getDoc(doc(db, 'seo_settings', 'published_pages')),
    ]);

    if (globalSnap.exists()) {
      const data = globalSnap.data() as Partial<SeoGlobalSettings>;
      result.global = {
        ...DEFAULT_GLOBAL_SEO_SETTINGS,
        ...data,
        sameAs: Array.isArray(data.sameAs) ? data.sameAs : DEFAULT_GLOBAL_SEO_SETTINGS.sameAs,
        sitelinks: Array.isArray(data.sitelinks)
          ? data.sitelinks
          : DEFAULT_GLOBAL_SEO_SETTINGS.sitelinks,
      };
      result.loadedFromFirestore = true;
    }

    if (manifestSnap.exists()) {
      const manifestData = manifestSnap.data() as { pages?: Record<string, SeoPageConfig> };
      if (manifestData && manifestData.pages && typeof manifestData.pages === 'object') {
        result.overridesById = manifestData.pages;
        result.loadedFromFirestore = true;
      }
    }
  } catch (err) {
    console.warn('[SEO Store] Using built-in SEO defaults (Firestore unavailable or empty):', err);
  }

  return result;
}

async function notifyServerSeoRefresh(changedPaths?: string[]): Promise<IndexNowStatus | null> {
  try {
    const idToken = await auth.currentUser?.getIdToken();
    const res = await fetch('/api/seo/refresh', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
      },
      body: JSON.stringify(changedPaths && changedPaths.length > 0 ? { changedPaths } : {}),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { indexNow?: IndexNowStatus | null };
    return data?.indexNow || null;
  } catch (err) {
    console.warn('[SEO Store] Server cache refresh notice:', err);
    return null;
  }
}

export async function triggerManualIndexNow(): Promise<IndexNowStatus> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Authentication required to notify IndexNow search engines.');
  }
  const idToken = await user.getIdToken();
  const res = await fetch('/api/seo/indexnow', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
  });
  const payload = (await res.json()) as { indexNow?: IndexNowStatus; error?: string };
  if (!res.ok || !payload.indexNow) {
    throw new Error(payload.error || 'Failed to ping IndexNow.');
  }
  return payload.indexNow;
}

export async function fetchSeoDiagnostics(): Promise<SeoDiagnostics> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Authentication required to load SEO diagnostics.');
  }
  const idToken = await user.getIdToken();
  const res = await fetch('/api/seo/diagnostics', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
  });
  const payload = (await res.json()) as SeoDiagnostics & { error?: string };
  if (!res.ok) {
    throw new Error(payload.error || 'Failed to fetch SEO diagnostics.');
  }
  return payload;
}

export function notifyClientSeoListeners(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('upsellity-seo-updated'));
  }
}

async function normalizeFaviconToPngBase64(file: File): Promise<{ mimeType: string; base64Data: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read selected image file.'));
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const size = 192;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ mimeType: file.type || 'image/png', base64Data: dataUrl });
          return;
        }
        ctx.clearRect(0, 0, size, size);
        const scale = Math.min(size / img.width, size / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const dx = (size - drawW) / 2;
        const dy = (size - drawH) / 2;
        ctx.drawImage(img, dx, dy, drawW, drawH);
        const pngDataUrl = canvas.toDataURL('image/png');
        resolve({ mimeType: 'image/png', base64Data: pngDataUrl });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => resolve(String(reader.result || ''));
    reader.readAsDataURL(file);
  });
}

export async function uploadSeoImage(
  file: File,
  target: 'favicon' | 'og'
): Promise<{ url: string; filename: string; sizeBytes: number }> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Authentication required to upload images.');
  }

  const allowedTypes = [
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp',
    'image/svg+xml',
    'image/x-icon',
    'image/vnd.microsoft.icon',
  ];
  const lowerName = file.name.toLowerCase();
  const inferredMime =
    file.type ||
    (lowerName.endsWith('.svg')
      ? 'image/svg+xml'
      : lowerName.endsWith('.ico')
      ? 'image/x-icon'
      : lowerName.endsWith('.webp')
      ? 'image/webp'
      : lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')
      ? 'image/jpeg'
      : 'image/png');

  if (!allowedTypes.includes(inferredMime)) {
    throw new Error('Unsupported format. Upload a PNG, JPG, WebP, SVG, or ICO image.');
  }
  if (file.size > 4 * 1024 * 1024) {
    throw new Error('Please choose an image smaller than 4 MB.');
  }

  let mimeType = inferredMime;
  let base64Data = '';

  if (
    target === 'favicon' &&
    inferredMime !== 'image/svg+xml' &&
    inferredMime !== 'image/x-icon' &&
    inferredMime !== 'image/vnd.microsoft.icon'
  ) {
    const normalized = await normalizeFaviconToPngBase64(file);
    mimeType = normalized.mimeType;
    base64Data = normalized.base64Data;
  } else {
    base64Data = await readFileAsBase64(file);
  }

  const idToken = await user.getIdToken();
  const res = await fetch('/api/seo/upload-image', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      target,
      filename: file.name,
      mimeType,
      base64Data,
    }),
  });

  const payload = (await res.json()) as {
    url?: string;
    filename?: string;
    sizeBytes?: number;
    error?: string;
  };
  if (!res.ok || !payload.url) {
    throw new Error(payload.error || 'Image upload failed.');
  }

  return {
    url: payload.url,
    filename: payload.filename || '',
    sizeBytes: payload.sizeBytes || 0,
  };
}

export async function saveGlobalSeoSettings(
  settings: SeoGlobalSettings
): Promise<IndexNowStatus | null> {
  const email = auth.currentUser?.email;
  if (!email) {
    throw new Error('Authentication required to update global SEO settings.');
  }

  const sanitized = sanitizeGlobalPayload(settings, email);
  const path = 'seo_settings/global';

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'seo_settings', 'global'), {
      ...sanitized,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }

  const indexNow = await notifyServerSeoRefresh();
  notifyClientSeoListeners();
  return indexNow;
}

export async function saveSeoPagesBatch(
  pagesToSave: SeoPageConfig[],
  currentManifest: Record<string, SeoPageConfig>
): Promise<{ pages: Record<string, SeoPageConfig>; indexNow: IndexNowStatus | null }> {
  const email = auth.currentUser?.email;
  if (!email) {
    throw new Error('Authentication required to publish page SEO metadata.');
  }

  const nextManifest: Record<string, SeoPageConfig> = { ...currentManifest };
  const sanitizedList = pagesToSave.map((p) => sanitizePagePayload(p, email));

  for (const cleanPage of sanitizedList) {
    nextManifest[cleanPage.pageId] = cleanPage;
  }

  const boundedEntries = Object.entries(nextManifest).slice(0, 300);
  const finalPagesMap = Object.fromEntries(boundedEntries);

  try {
    // Firestore batch supports up to 500 writes; split safely if needed
    const chunkSize = 400;
    for (let i = 0; i < sanitizedList.length; i += chunkSize) {
      const chunk = sanitizedList.slice(i, i + chunkSize);
      const batch = writeBatch(db);
      for (const pageDoc of chunk) {
        batch.set(doc(db, 'seo_pages', pageDoc.pageId), {
          ...pageDoc,
          updatedAt: serverTimestamp(),
        });
      }
      if (i + chunkSize >= sanitizedList.length) {
        batch.set(doc(db, 'seo_settings', 'published_pages'), {
          pages: finalPagesMap,
          pageCount: Object.keys(finalPagesMap).length,
          updatedBy: clampText(email, 200),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
    }

    if (sanitizedList.length === 0) {
      const batch = writeBatch(db);
      batch.set(doc(db, 'seo_settings', 'published_pages'), {
        pages: finalPagesMap,
        pageCount: Object.keys(finalPagesMap).length,
        updatedBy: clampText(email, 200),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seo_pages');
  }

  const changedPaths = sanitizedList.map((p) => p.path).filter(Boolean);
  const indexNow = await notifyServerSeoRefresh(changedPaths);
  notifyClientSeoListeners();
  return { pages: finalPagesMap, indexNow };
}

export async function resetSeoPageToDefault(
  pageId: string,
  currentManifest: Record<string, SeoPageConfig>
): Promise<{ pages: Record<string, SeoPageConfig>; indexNow: IndexNowStatus | null }> {
  const email = auth.currentUser?.email;
  if (!email) {
    throw new Error('Authentication required to reset page metadata.');
  }

  const fallbackPath =
    currentManifest[pageId]?.path || BASE_DEFAULT_PAGES_BY_ID[pageId]?.path || '/';
  const nextManifest = { ...currentManifest };
  delete nextManifest[pageId];

  try {
    await deleteDoc(doc(db, 'seo_pages', pageId)).catch(() => {});
    const batch = writeBatch(db);
    batch.set(doc(db, 'seo_settings', 'published_pages'), {
      pages: nextManifest,
      pageCount: Object.keys(nextManifest).length,
      updatedBy: clampText(email, 200),
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `seo_pages/${pageId}`);
  }

  const indexNow = await notifyServerSeoRefresh([fallbackPath]);
  notifyClientSeoListeners();
  return { pages: nextManifest, indexNow };
}

// =========================================================================
// Bulk CSV & JSON Serialization / Parsing Helpers for "Desired Format" Import
// =========================================================================

const CSV_COLUMNS = [
  'pageId',
  'path',
  'category',
  'label',
  'title',
  'description',
  'keywords',
  'canonicalOverride',
  'robots',
  'h1Override',
  'geoDirectAnswer',
  'ogTitle',
  'ogDescription',
  'ogType',
  'ogImage',
  'ogImageAlt',
  'twitterCard',
  'twitterTitle',
  'twitterDescription',
  'twitterImage',
  'schemaType',
  'schemaPrice',
  'schemaPriceCurrency',
  'includeInSitemap',
  'sitemapPriority',
  'sitemapChangefreq',
  'includeInSitelinks',
  'customFaqsJson',
] as const;

function escapeCsvCell(val: string): string {
  const str = String(val ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportPagesToCsv(pages: SeoPageConfig[]): string {
  const header = CSV_COLUMNS.join(',');
  const rows = pages.map((p) => {
    const rowValues: Record<string, string> = {
      pageId: p.pageId,
      path: p.path,
      category: p.category,
      label: p.label,
      title: p.title,
      description: p.description,
      keywords: p.keywords,
      canonicalOverride: p.canonicalOverride,
      robots: p.robots,
      h1Override: p.h1Override,
      geoDirectAnswer: p.geoDirectAnswer,
      ogTitle: p.ogTitle,
      ogDescription: p.ogDescription,
      ogType: p.ogType,
      ogImage: p.ogImage,
      ogImageAlt: p.ogImageAlt,
      twitterCard: p.twitterCard,
      twitterTitle: p.twitterTitle,
      twitterDescription: p.twitterDescription,
      twitterImage: p.twitterImage,
      schemaType: p.schemaType,
      schemaPrice: p.schemaPrice,
      schemaPriceCurrency: p.schemaPriceCurrency,
      includeInSitemap: String(p.includeInSitemap),
      sitemapPriority: p.sitemapPriority,
      sitemapChangefreq: p.sitemapChangefreq,
      includeInSitelinks: String(p.includeInSitelinks),
      customFaqsJson: JSON.stringify(p.customFaqs || []),
    };
    return CSV_COLUMNS.map((col) => escapeCsvCell(rowValues[col] ?? '')).join(',');
  });
  return [header, ...rows].join('\n');
}

function parseCsvMatrix(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell);
        cell = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function normalizeImportHeader(rawHeader: string): string {
  return rawHeader.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function mapRawRecordToSeoPage(
  rec: Record<string, unknown>,
  catalogById: Record<string, SeoPageConfig>,
  catalogByPath: Record<string, SeoPageConfig>
): SeoPageConfig | null {
  const normalizedObj: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(rec)) {
    normalizedObj[normalizeImportHeader(k)] = v;
  }

  const pickStr = (...keys: string[]): string | undefined => {
    for (const k of keys) {
      const val = normalizedObj[k];
      if (typeof val === 'string' && val.trim() !== '') return val.trim();
      if (typeof val === 'number') return String(val);
    }
    return undefined;
  };

  const rawPath = pickStr('path', 'url', 'pageurl', 'slug', 'route');
  const rawPageId = pickStr('pageid', 'id');

  let matchedBase: SeoPageConfig | undefined = rawPageId ? catalogById[rawPageId] : undefined;
  if (!matchedBase && rawPath) {
    const cleanPath = rawPath.startsWith('http')
      ? normalizeRoutePath(new URL(rawPath).pathname)
      : normalizeRoutePath(rawPath.startsWith('/') ? rawPath : `/${rawPath}`);
    matchedBase = catalogByPath[cleanPath];
  }

  if (!matchedBase && !rawPath && !rawPageId) return null;

  const fallbackPath = rawPath
    ? rawPath.startsWith('http')
      ? normalizeRoutePath(new URL(rawPath).pathname)
      : normalizeRoutePath(rawPath.startsWith('/') ? rawPath : `/${rawPath}`)
    : matchedBase?.path || '/';

  const fallbackPageId =
    matchedBase?.pageId ||
    rawPageId ||
    (fallbackPath === '/' ? 'home' : fallbackPath.replace(/^\//, '').replace(/[^a-zA-Z0-9_-]/g, '-'));

  const base: SeoPageConfig = matchedBase || BASE_DEFAULT_PAGES_BY_ID[fallbackPageId] || {
    pageId: fallbackPageId,
    path: fallbackPath,
    category: 'core',
    label: pickStr('label', 'pagename', 'name') || fallbackPath,
    title: 'UpsellityAI',
    description: '',
    keywords: '',
    canonicalOverride: '',
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    h1Override: '',
    geoDirectAnswer: '',
    ogTitle: '',
    ogDescription: '',
    ogType: 'website',
    ogImage: '',
    ogImageAlt: '',
    twitterCard: 'summary_large_image',
    twitterTitle: '',
    twitterDescription: '',
    twitterImage: '',
    schemaType: 'WebPage',
    schemaPrice: '',
    schemaPriceCurrency: 'USD',
    customFaqs: [],
    includeInSitemap: true,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'weekly',
    includeInSitelinks: false,
  };

  const nextTitle = pickStr('title', 'metatitle', 'seotitle') ?? base.title;
  const nextDesc = pickStr('description', 'metadescription', 'seodescription') ?? base.description;

  const boolFromStr = (val: unknown, fallback: boolean): boolean => {
    if (typeof val === 'boolean') return val;
    if (typeof val === 'string') {
      const v = val.trim().toLowerCase();
      if (v === 'true' || v === 'yes' || v === '1') return true;
      if (v === 'false' || v === 'no' || v === '0') return false;
    }
    return fallback;
  };

  let parsedFaqs = base.customFaqs;
  const rawFaqsVal = normalizedObj.customfaqs ?? normalizedObj.customfaqsjson ?? normalizedObj.faqs;
  if (Array.isArray(rawFaqsVal)) {
    parsedFaqs = rawFaqsVal as SeoFaqItem[];
  } else if (typeof rawFaqsVal === 'string' && rawFaqsVal.trim().startsWith('[')) {
    try {
      const arr = JSON.parse(rawFaqsVal);
      if (Array.isArray(arr)) parsedFaqs = arr;
    } catch {
      // keep fallback
    }
  }

  return {
    ...base,
    label: pickStr('label', 'pagename', 'name') ?? base.label,
    title: nextTitle,
    description: nextDesc,
    keywords: pickStr('keywords', 'metakeywords', 'focuskeywords') ?? base.keywords,
    canonicalOverride: pickStr('canonicaloverride', 'canonical', 'canonicalurl') ?? base.canonicalOverride,
    robots: pickStr('robots', 'metarobots') ?? base.robots,
    h1Override: pickStr('h1override', 'h1', 'heading') ?? base.h1Override,
    geoDirectAnswer: pickStr('geodirectanswer', 'geosummary', 'aisummary') ?? base.geoDirectAnswer,
    ogTitle: pickStr('ogtitle') ?? nextTitle ?? base.ogTitle,
    ogDescription: pickStr('ogdescription', 'ogdesc') ?? nextDesc ?? base.ogDescription,
    ogType: (pickStr('ogtype') as SeoPageConfig['ogType']) || base.ogType,
    ogImage: pickStr('ogimage') ?? base.ogImage,
    ogImageAlt: pickStr('ogimagealt') ?? nextTitle ?? base.ogImageAlt,
    twitterCard: (pickStr('twittercard') as SeoPageConfig['twitterCard']) || base.twitterCard,
    twitterTitle: pickStr('twittertitle') ?? nextTitle ?? base.twitterTitle,
    twitterDescription: pickStr('twitterdescription') ?? nextDesc ?? base.twitterDescription,
    twitterImage: pickStr('twitterimage') ?? base.twitterImage,
    schemaType: (pickStr('schematype', 'schema') as SeoSchemaType) || base.schemaType,
    schemaPrice: pickStr('schemaprice', 'price') ?? base.schemaPrice,
    schemaPriceCurrency: pickStr('schemapricecurrency', 'currency') ?? base.schemaPriceCurrency,
    includeInSitemap: boolFromStr(
      normalizedObj.includeinsitemap ?? normalizedObj.sitemap,
      base.includeInSitemap
    ),
    sitemapPriority: pickStr('sitemappriority', 'priority') ?? base.sitemapPriority,
    sitemapChangefreq:
      (pickStr('sitemapchangefreq', 'changefreq') as SeoChangeFreq) || base.sitemapChangefreq,
    includeInSitelinks: boolFromStr(
      normalizedObj.includeinsitelinks ?? normalizedObj.sitelink ?? normalizedObj.sitelinks,
      base.includeInSitelinks
    ),
    customFaqs: parsedFaqs,
  };
}

export function parseBulkSeoImport(
  rawText: string,
  catalog: SeoPageConfig[]
): { parsed: SeoPageConfig[]; format: 'json' | 'csv'; error?: string } {
  const trimmed = (rawText || '').trim();
  if (!trimmed) {
    return { parsed: [], format: 'json', error: 'Paste JSON or CSV metadata first.' };
  }

  const catalogById = Object.fromEntries(catalog.map((p) => [p.pageId, p]));
  const catalogByPath = Object.fromEntries(catalog.map((p) => [normalizeRoutePath(p.path), p]));

  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const json = JSON.parse(trimmed);
      const list = Array.isArray(json)
        ? json
        : Array.isArray(json.pages)
        ? json.pages
        : Object.values(json.pages || json);
      const mapped = list
        .map((item: unknown) =>
          item && typeof item === 'object'
            ? mapRawRecordToSeoPage(item as Record<string, unknown>, catalogById, catalogByPath)
            : null
        )
        .filter((x: SeoPageConfig | null): x is SeoPageConfig => x !== null);
      if (mapped.length === 0) {
        return {
          parsed: [],
          format: 'json',
          error: 'No valid page records matched known paths/pageIds in JSON.',
        };
      }
      return { parsed: mapped, format: 'json' };
    } catch (err: any) {
      return {
        parsed: [],
        format: 'json',
        error: `Invalid JSON syntax: ${err?.message || 'parse failed'}`,
      };
    }
  }

  const matrix = parseCsvMatrix(trimmed);
  if (matrix.length < 2) {
    return {
      parsed: [],
      format: 'csv',
      error: 'CSV must include a header row and at least one page row.',
    };
  }

  const headers = matrix[0];
  const mapped: SeoPageConfig[] = [];
  for (let i = 1; i < matrix.length; i++) {
    const row = matrix[i];
    if (row.every((c) => c.trim() === '')) continue;
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      if (h.trim()) obj[h.trim()] = row[idx] ?? '';
    });
    const page = mapRawRecordToSeoPage(obj, catalogById, catalogByPath);
    if (page) mapped.push(page);
  }

  if (mapped.length === 0) {
    return {
      parsed: [],
      format: 'csv',
      error: 'No rows contained valid pageId or path columns.',
    };
  }

  return { parsed: mapped, format: 'csv' };
}
