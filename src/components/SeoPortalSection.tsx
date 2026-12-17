import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  Search,
  Globe,
  FileSpreadsheet,
  Save,
  RotateCcw,
  ExternalLink,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  Download,
  CheckCircle2,
  AlertCircle,
  Lock,
  LogOut,
  Copy,
  Image as ImageIcon,
  Bot,
  Send,
  RefreshCw,
} from 'lucide-react';
import {
  auth,
  googleAdminSignIn,
  logout,
  isAuthorizedSeoUser,
  SEO_ADMIN_EMAIL,
} from '../lib/firebase';
import { articles as HELP_ARTICLES, slugify as slugifyHelpTitle } from './helpArticlesData';
import {
  BASE_DEFAULT_PAGES,
  buildHelpArticleDefaultSeo,
  DEFAULT_ROBOTS_INDEX,
  type SeoPageConfig,
  type SeoGlobalSettings,
  type SeoCategory,
  type SeoSchemaType,
  type SeoChangeFreq,
} from '../data/seoDefaults';
import {
  saveGlobalSeoSettings,
  saveSeoPagesBatch,
  resetSeoPageToDefault,
  exportPagesToCsv,
  parseBulkSeoImport,
  uploadSeoImage,
  triggerManualIndexNow,
  fetchSeoDiagnostics,
  type IndexNowStatus,
  type SeoDiagnostics,
} from '../lib/seoStore';

interface SeoPortalSectionProps {
  globalSettings: SeoGlobalSettings;
  overridesById: Record<string, SeoPageConfig>;
  onNavigate: (target: string) => void;
  onLocalStateUpdate: (nextGlobal: SeoGlobalSettings, nextOverrides: Record<string, SeoPageConfig>) => void;
}

type PortalTab = 'pages' | 'global' | 'bulk';
type CategoryFilter = 'all' | SeoCategory;

const SCHEMA_TYPE_OPTIONS: SeoSchemaType[] = [
  'WebPage',
  'SoftwareApplication',
  'ContactPage',
  'FAQPage',
  'TechArticle',
  'AboutPage',
  'Product',
  'CollectionPage',
];

const CHANGEFREQ_OPTIONS: SeoChangeFreq[] = [
  'daily',
  'weekly',
  'monthly',
  'yearly',
  'hourly',
  'always',
  'never',
];

const ROBOTS_PRESETS = [
  {
    label: 'Index + Rich Snippets (Recommended)',
    value: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  },
  { label: 'Index & Follow (Standard)', value: 'index, follow' },
  { label: 'Noindex, Follow', value: 'noindex, follow' },
  { label: 'Noindex, Nofollow', value: 'noindex, nofollow' },
];

export default function SeoPortalSection({
  globalSettings,
  overridesById,
  onNavigate,
  onLocalStateUpdate,
}: SeoPortalSectionProps) {
  const [user, setUser] = useState<User | null>(() => auth.currentUser);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<PortalTab>('pages');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Full catalog of default pages (Core + 11 Pillars + Legal + All Help Articles)
  const helpDefaultPages = useMemo<SeoPageConfig[]>(() => {
    const seen = new Set<string>();
    const list: SeoPageConfig[] = [];
    for (const art of HELP_ARTICLES) {
      const slug = slugifyHelpTitle(art.title);
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      list.push(buildHelpArticleDefaultSeo(art.title, art.summary || '', slug));
    }
    return list;
  }, []);

  const defaultCatalog = useMemo<SeoPageConfig[]>(
    () => [...BASE_DEFAULT_PAGES, ...helpDefaultPages],
    [helpDefaultPages]
  );

  const defaultById = useMemo(
    () => Object.fromEntries(defaultCatalog.map((p) => [p.pageId, p])),
    [defaultCatalog]
  );

  const mergedCatalog = useMemo<SeoPageConfig[]>(
    () =>
      defaultCatalog.map((def) => {
        const override = overridesById[def.pageId];
        return override ? { ...def, ...override } : def;
      }),
    [defaultCatalog, overridesById]
  );

  const [selectedPageId, setSelectedPageId] = useState<string>('home');
  const [draftPage, setDraftPage] = useState<SeoPageConfig>(() => {
    const base = BASE_DEFAULT_PAGES[0];
    return overridesById[base.pageId] ? { ...base, ...overridesById[base.pageId] } : base;
  });

  const [draftGlobal, setDraftGlobal] = useState<SeoGlobalSettings>(globalSettings);

  useEffect(() => {
    setDraftGlobal(globalSettings);
  }, [globalSettings]);

  // Sync draftPage whenever selectedPageId or overridesById changes
  useEffect(() => {
    const base = defaultById[selectedPageId] || BASE_DEFAULT_PAGES[0];
    const merged = overridesById[base.pageId] ? { ...base, ...overridesById[base.pageId] } : base;
    setDraftPage(merged);
  }, [selectedPageId, defaultById, overridesById]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  const [isSaving, setIsSaving] = useState(false);
  const [isPingingIndexNow, setIsPingingIndexNow] = useState(false);
  const [diagnostics, setDiagnostics] = useState<SeoDiagnostics | null>(null);
  const [uploadingTarget, setUploadingTarget] = useState<'favicon' | 'global-og' | 'page-og' | null>(null);
  const [statusBanner, setStatusBanner] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Bulk Import/Export state
  const [bulkInput, setBulkInput] = useState('');
  const [bulkPreview, setBulkPreview] = useState<SeoPageConfig[] | null>(null);
  const [bulkError, setBulkError] = useState<string | null>(null);

  const isAuthorized = isAuthorizedSeoUser(user);

  const loadDiagnostics = async () => {
    if (!isAuthorizedSeoUser(auth.currentUser)) return;
    try {
      const data = await fetchSeoDiagnostics();
      setDiagnostics(data);
    } catch {
      // Non-blocking diagnostics load
    }
  };

  useEffect(() => {
    if (isAuthorized) {
      loadDiagnostics();
    } else {
      setDiagnostics(null);
    }
  }, [isAuthorized]);

  const filteredPages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mergedCatalog.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        p.label.toLowerCase().includes(q) ||
        p.path.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.pageId.toLowerCase().includes(q)
      );
    });
  }, [mergedCatalog, categoryFilter, searchQuery]);

  const handleSignIn = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const signedInUser = await googleAdminSignIn();
      if (!isAuthorizedSeoUser(signedInUser)) {
        setAuthError(
          `Signed in as ${signedInUser.email || 'unknown'}. Only verified admin (${SEO_ADMIN_EMAIL}) can publish changes.`
        );
      }
    } catch (err: any) {
      setAuthError(err?.message || 'Google Sign-In cancelled or failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const formatIndexNowNotice = (indexNow: IndexNowStatus | null): string => {
    if (!indexNow) return ' Sitemaps updated.';
    return indexNow.ok
      ? ` Sitemaps updated & IndexNow notified (${indexNow.urlCount} URL${indexNow.urlCount === 1 ? '' : 's'}).`
      : ` Sitemaps updated (${indexNow.message}).`;
  };

  const handleSaveCurrentPage = async () => {
    if (!isAuthorized) return;
    setIsSaving(true);
    setStatusBanner(null);
    try {
      const { pages: nextOverrides, indexNow } = await saveSeoPagesBatch([draftPage], overridesById);
      onLocalStateUpdate(globalSettings, nextOverrides);
      if (indexNow) {
        setDiagnostics((prev) => (prev ? { ...prev, lastIndexNowStatus: indexNow } : prev));
      }
      setStatusBanner({
        type: 'success',
        text: `Published SEO metadata for ${draftPage.path} (${draftPage.label}).${formatIndexNowNotice(indexNow)}`,
      });
    } catch (err: any) {
      setStatusBanner({
        type: 'error',
        text: err?.message || 'Failed to save page SEO metadata.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetPage = async () => {
    if (!isAuthorized) return;
    setIsSaving(true);
    setStatusBanner(null);
    try {
      const { pages: nextOverrides, indexNow } = await resetSeoPageToDefault(
        draftPage.pageId,
        overridesById
      );
      onLocalStateUpdate(globalSettings, nextOverrides);
      if (indexNow) {
        setDiagnostics((prev) => (prev ? { ...prev, lastIndexNowStatus: indexNow } : prev));
      }
      const fallback = defaultById[draftPage.pageId] || draftPage;
      setDraftPage(fallback);
      setStatusBanner({
        type: 'success',
        text: `Reset ${draftPage.path} back to built-in default metadata.${formatIndexNowNotice(indexNow)}`,
      });
    } catch (err: any) {
      setStatusBanner({
        type: 'error',
        text: err?.message || 'Failed to reset page metadata.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveGlobal = async () => {
    if (!isAuthorized) return;
    setIsSaving(true);
    setStatusBanner(null);
    try {
      const indexNow = await saveGlobalSeoSettings(draftGlobal);
      onLocalStateUpdate(draftGlobal, overridesById);
      loadDiagnostics();
      setStatusBanner({
        type: 'success',
        text: `Saved Global Domain (${draftGlobal.canonicalBaseUrl}), Favicon, Verification Codes & Sitelinks.${formatIndexNowNotice(indexNow)}`,
      });
    } catch (err: any) {
      setStatusBanner({
        type: 'error',
        text: err?.message || 'Failed to save global SEO settings.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handlePingIndexNow = async () => {
    if (!isAuthorized) return;
    setIsPingingIndexNow(true);
    setStatusBanner(null);
    try {
      const indexNow = await triggerManualIndexNow();
      setDiagnostics((prev) => (prev ? { ...prev, lastIndexNowStatus: indexNow } : prev));
      setStatusBanner({
        type: indexNow.ok ? 'success' : 'error',
        text: indexNow.message,
      });
    } catch (err: any) {
      setStatusBanner({
        type: 'error',
        text: err?.message || 'Failed to notify IndexNow search engines.',
      });
    } finally {
      setIsPingingIndexNow(false);
    }
  };

  const handleUploadSiteFavicon = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !isAuthorized) return;
    setUploadingTarget('favicon');
    setStatusBanner(null);
    try {
      const uploaded = await uploadSeoImage(file, 'favicon');
      const nextGlobal: SeoGlobalSettings = {
        ...draftGlobal,
        logoUrl: uploaded.url,
      };
      setDraftGlobal(nextGlobal);
      const indexNow = await saveGlobalSeoSettings(nextGlobal);
      onLocalStateUpdate(nextGlobal, overridesById);
      if (indexNow) {
        setDiagnostics((prev) => (prev ? { ...prev, lastIndexNowStatus: indexNow } : prev));
      }
      setStatusBanner({
        type: 'success',
        text: `Uploaded & published new Site Favicon (${uploaded.url}).${formatIndexNowNotice(indexNow)}`,
      });
    } catch (err: any) {
      setStatusBanner({
        type: 'error',
        text: err?.message || 'Failed to upload site favicon.',
      });
    } finally {
      setUploadingTarget(null);
    }
  };

  const handleUploadGlobalOgImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !isAuthorized) return;
    setUploadingTarget('global-og');
    setStatusBanner(null);
    try {
      const uploaded = await uploadSeoImage(file, 'og');
      const nextGlobal: SeoGlobalSettings = {
        ...draftGlobal,
        defaultOgImage: uploaded.url,
      };
      setDraftGlobal(nextGlobal);
      const indexNow = await saveGlobalSeoSettings(nextGlobal);
      onLocalStateUpdate(nextGlobal, overridesById);
      if (indexNow) {
        setDiagnostics((prev) => (prev ? { ...prev, lastIndexNowStatus: indexNow } : prev));
      }
      setStatusBanner({
        type: 'success',
        text: `Uploaded & published new Default Social Share / OG Image (${uploaded.url}).${formatIndexNowNotice(indexNow)}`,
      });
    } catch (err: any) {
      setStatusBanner({
        type: 'error',
        text: err?.message || 'Failed to upload default OG image.',
      });
    } finally {
      setUploadingTarget(null);
    }
  };

  const handleUploadPageOgImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !isAuthorized) return;
    setUploadingTarget('page-og');
    setStatusBanner(null);
    try {
      const uploaded = await uploadSeoImage(file, 'og');
      setDraftPage((prev) => ({
        ...prev,
        ogImage: uploaded.url,
        twitterImage: prev.twitterImage || uploaded.url,
      }));
      setStatusBanner({
        type: 'success',
        text: `Uploaded page OG image (${uploaded.url}). Click Save & Publish to apply it to ${draftPage.path}.`,
      });
    } catch (err: any) {
      setStatusBanner({
        type: 'error',
        text: err?.message || 'Failed to upload page OG image.',
      });
    } finally {
      setUploadingTarget(null);
    }
  };

  const handleDownloadCsv = () => {
    const csv = exportPagesToCsv(mergedCatalog);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `upsellity-seo-metadata-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadJson = () => {
    const json = JSON.stringify(
      {
        global: draftGlobal,
        pages: mergedCatalog,
      },
      null,
      2
    );
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `upsellity-seo-metadata-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      setBulkInput(content);
      const res = parseBulkSeoImport(content, mergedCatalog);
      if (res.error) {
        setBulkError(res.error);
        setBulkPreview(null);
      } else {
        setBulkError(null);
        setBulkPreview(res.parsed);
      }
    };
    reader.readAsText(file);
  };

  const handleParseBulkText = () => {
    const res = parseBulkSeoImport(bulkInput, mergedCatalog);
    if (res.error) {
      setBulkError(res.error);
      setBulkPreview(null);
    } else {
      setBulkError(null);
      setBulkPreview(res.parsed);
    }
  };

  const handleApplyBulkPublish = async () => {
    if (!isAuthorized || !bulkPreview || bulkPreview.length === 0) return;
    setIsSaving(true);
    setStatusBanner(null);
    try {
      const { pages: nextOverrides, indexNow } = await saveSeoPagesBatch(bulkPreview, overridesById);
      onLocalStateUpdate(globalSettings, nextOverrides);
      if (indexNow) {
        setDiagnostics((prev) => (prev ? { ...prev, lastIndexNowStatus: indexNow } : prev));
      }
      setStatusBanner({
        type: 'success',
        text: `Bulk imported & published SEO metadata for ${bulkPreview.length} page(s).${formatIndexNowNotice(indexNow)}`,
      });
      setBulkPreview(null);
      setBulkInput('');
    } catch (err: any) {
      setStatusBanner({
        type: 'error',
        text: err?.message || 'Bulk publish failed.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const updateSitelink = (idx: number, patch: Partial<SeoGlobalSettings['sitelinks'][number]>) => {
    setDraftGlobal((prev) => {
      const next = [...prev.sitelinks];
      next[idx] = { ...next[idx], ...patch };
      return { ...prev, sitelinks: next };
    });
  };

  const moveSitelink = (idx: number, dir: -1 | 1) => {
    setDraftGlobal((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.sitelinks.length) return prev;
      const next = [...prev.sitelinks];
      const temp = next[idx];
      next[idx] = next[target];
      next[target] = temp;
      return {
        ...prev,
        sitelinks: next.map((s, i) => ({ ...s, order: i + 1 })),
      };
    });
  };

  const titleLen = draftPage.title.length;
  const descLen = draftPage.description.length;
  const effectiveBaseUrl = (draftGlobal.canonicalBaseUrl || 'https://www.upsellity.site').replace(/\/+$/, '');
  const effectiveCanonical = draftPage.canonicalOverride?.trim()
    ? draftPage.canonicalOverride.startsWith('http')
      ? draftPage.canonicalOverride
      : `${effectiveBaseUrl}${draftPage.canonicalOverride.startsWith('/') ? '' : '/'}${draftPage.canonicalOverride}`
    : `${effectiveBaseUrl}${draftPage.path}`;

  const effectiveOgImage = draftPage.ogImage?.trim() || draftGlobal.defaultOgImage;

  if (!isAuthorized) {
    return (
      <div className="max-w-xl mx-auto py-12 px-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-6">
          <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-800">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              UpsellityAI SEO Management Portal
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in with the authorized administrator Google account ({SEO_ADMIN_EMAIL}) to edit per-page meta tags, structured data, sitemap priorities, canonical domain, and Google Sitelinks configuration.
            </p>
          </div>

          {authError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {user && !isAuthorized && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 space-y-2">
              <p>
                Currently signed in as <strong>{user.email}</strong>
                {!user.emailVerified ? ' (email unverified)' : ''}. Switch to {SEO_ADMIN_EMAIL}.
              </p>
              <button
                type="button"
                onClick={() => logout()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 underline cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign out
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleSignIn}
            disabled={authLoading}
            className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition cursor-pointer disabled:opacity-60"
          >
            {authLoading ? 'Signing in...' : 'Sign in with Google Admin Account'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Top Portal Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Admin Workspace</span>
            <span aria-hidden="true">·</span>
            <span>{user?.email}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{mergedCatalog.length} Indexed Routes</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            SEO &amp; Sitelinks Command Portal
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Mode Tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('pages')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'pages'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Per-Page Metadata
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('global')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'global'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Domain &amp; Sitelinks
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('bulk')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'bulk'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Bulk CSV / JSON
            </button>
          </div>

          <button
            type="button"
            onClick={() => logout()}
            className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Status Notification */}
      {statusBanner && (
        <div
          className={`p-4 rounded-xl border text-sm flex items-center justify-between gap-3 ${
            statusBanner.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {statusBanner.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{statusBanner.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            className="text-xs font-semibold underline cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* TAB 1: PER-PAGE EDITOR */}
      {activeTab === 'pages' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Directory */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 space-y-4 lg:sticky lg:top-24">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pages, slugs, or titles..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-400"
              />
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  ['all', 'All'],
                  ['core', 'Core'],
                  ['pillar', '11 Pillars'],
                  ['help', 'Help Docs'],
                  ['legal', 'Legal'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCategoryFilter(key)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition whitespace-nowrap shrink-0 cursor-pointer ${
                    categoryFilter === key
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 pr-1">
              {filteredPages.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-500">No matching routes.</p>
              ) : (
                filteredPages.map((p) => {
                  const isSelected = p.pageId === selectedPageId;
                  const isOverridden = Boolean(overridesById[p.pageId]);
                  const isNoIndex = p.robots.toLowerCase().includes('noindex');
                  return (
                    <button
                      key={p.pageId}
                      type="button"
                      onClick={() => setSelectedPageId(p.pageId)}
                      className={`w-full text-left py-2.5 px-3 rounded-lg transition cursor-pointer flex items-center justify-between gap-2 ${
                        isSelected ? 'bg-slate-900 text-white' : 'hover:bg-slate-50 text-slate-900'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">{p.label}</p>
                        <p
                          className={`text-[11px] font-mono truncate ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {p.path}
                        </p>
                      </div>
                      <div className="text-[10px] font-medium shrink-0 flex items-center gap-1.5">
                        {isNoIndex && (
                          <span className={isSelected ? 'text-amber-300' : 'text-amber-600'}>
                            noindex
                          </span>
                        )}
                        {isOverridden && (
                          <span className={isSelected ? 'text-emerald-300' : 'text-emerald-600'}>
                            Saved
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* Main Per-Page Form + SERP Preview */}
          <div className="lg:col-span-8 space-y-6">
            {/* Page Toolbar */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="capitalize">{draftPage.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{draftPage.path}</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 truncate">{draftPage.label}</h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {draftPage.category !== 'help' && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(draftPage.pageId === 'home' ? 'home' : draftPage.path.slice(1))
                    }
                    className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    View Route
                  </button>
                )}

                {overridesById[draftPage.pageId] && (
                  <button
                    type="button"
                    onClick={handleResetPage}
                    disabled={isSaving}
                    className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Default
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleSaveCurrentPage}
                  disabled={isSaving}
                  className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  <Save className="w-3.5 h-3.5" />
                  {isSaving ? 'Publishing...' : 'Save & Publish'}
                </button>
              </div>
            </div>

            {/* Live Google SERP Preview */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Live Google Search Snippet Preview
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('global')}
                  className="text-[11px] font-semibold text-orange-600 hover:text-orange-700 underline cursor-pointer"
                >
                  Change Left Site Icon
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <div className="flex items-center gap-2.5 text-xs text-slate-700">
                  <div className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                    <img
                      src={draftGlobal.logoUrl || '/favicon.svg'}
                      alt={draftGlobal.siteName || 'Site Icon'}
                      className="w-4 h-4 object-contain"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/favicon.svg';
                      }}
                    />
                  </div>
                  <div className="leading-tight min-w-0">
                    <div className="font-medium text-slate-900">{draftGlobal.siteName}</div>
                    <div className="text-[11px] text-slate-500 truncate max-w-md">
                      {effectiveCanonical}
                    </div>
                  </div>
                </div>
                <p className="text-lg font-medium text-[#1a0dab] leading-snug break-words">
                  {draftPage.title || 'Untitled Page'}
                </p>
                <p className="text-xs text-[#4d5156] leading-relaxed break-words">
                  {draftPage.description || 'No meta description set.'}
                </p>

                {draftPage.pageId === 'home' && (
                  <div className="pt-3 mt-2 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {draftGlobal.sitelinks
                      .filter((s) => s.enabled)
                      .slice(0, 6)
                      .map((s, idx) => (
                        <div key={idx} className="text-xs">
                          <p className="font-medium text-[#1a0dab] truncate">{s.name}</p>
                          <p className="text-[10px] text-slate-500 truncate">{s.path}</p>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>

            {/* 1. Core Search Metadata */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                1. Search Engine Meta Tags &amp; Indexing
              </h3>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-semibold text-slate-700">
                    Meta &lt;title&gt; Tag
                  </label>
                  <span
                    className={`tabular-nums font-mono text-[11px] ${
                      titleLen > 65
                        ? 'text-red-600'
                        : titleLen >= 30
                        ? 'text-emerald-600'
                        : 'text-amber-600'
                    }`}
                  >
                    {titleLen} / 60 recommended (max 160)
                  </span>
                </div>
                <input
                  type="text"
                  maxLength={160}
                  value={draftPage.title}
                  onChange={(e) => setDraftPage({ ...draftPage, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-500"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-semibold text-slate-700">
                    Meta Description (&lt;meta name=&quot;description&quot;&gt;)
                  </label>
                  <span
                    className={`tabular-nums font-mono text-[11px] ${
                      descLen > 165
                        ? 'text-red-600'
                        : descLen >= 110
                        ? 'text-emerald-600'
                        : 'text-amber-600'
                    }`}
                  >
                    {descLen} / 120–160 recommended (max 500)
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={500}
                  value={draftPage.description}
                  onChange={(e) => setDraftPage({ ...draftPage, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Canonical URL Override (optional)
                  </label>
                  <input
                    type="text"
                    maxLength={300}
                    placeholder={`${effectiveBaseUrl}${draftPage.path}`}
                    value={draftPage.canonicalOverride}
                    onChange={(e) =>
                      setDraftPage({ ...draftPage, canonicalOverride: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-xs font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-slate-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Robots Indexing Directive
                  </label>
                  <select
                    value={
                      ROBOTS_PRESETS.some((r) => r.value === draftPage.robots)
                        ? draftPage.robots
                        : 'custom'
                    }
                    onChange={(e) => {
                      if (e.target.value !== 'custom') {
                        setDraftPage({ ...draftPage, robots: e.target.value });
                      }
                    }}
                    className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-slate-500"
                  >
                    {ROBOTS_PRESETS.map((preset) => (
                      <option key={preset.value} value={preset.value}>
                        {preset.label}
                      </option>
                    ))}
                    <option value="custom">Custom Robots Directive</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Robots Directive String
                  </label>
                  <input
                    type="text"
                    maxLength={160}
                    value={draftPage.robots}
                    onChange={(e) =>
                      setDraftPage({
                        ...draftPage,
                        robots: e.target.value || DEFAULT_ROBOTS_INDEX,
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs font-mono border border-slate-200 rounded-lg focus:outline-none focus:border-slate-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Keywords &amp; Semantic Entities
                  </label>
                  <input
                    type="text"
                    maxLength={1000}
                    value={draftPage.keywords}
                    onChange={(e) => setDraftPage({ ...draftPage, keywords: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-slate-500"
                  />
                </div>
              </div>
            </div>

            {/* 2. Page H1 & AI/GEO Answer */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                2. Visible &lt;h1&gt; Heading &amp; AI / GEO Direct Answer
              </h3>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Primary Page &lt;h1&gt; Override (leave blank to keep component default)
                </label>
                <input
                  type="text"
                  maxLength={220}
                  placeholder="Optional visible H1 headline override..."
                  value={draftPage.h1Override}
                  onChange={(e) => setDraftPage({ ...draftPage, h1Override: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  GEO / LLM Direct Answer Summary (feeds JSON-LD &amp; /llms.txt)
                </label>
                <textarea
                  rows={3}
                  maxLength={2000}
                  value={draftPage.geoDirectAnswer}
                  onChange={(e) => setDraftPage({ ...draftPage, geoDirectAnswer: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-500"
                />
              </div>
            </div>

            {/* 3. OpenGraph & Twitter Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-900">
                  3. OpenGraph &amp; Twitter / X Social Share Cards
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setDraftPage((prev) => ({
                      ...prev,
                      ogTitle: prev.title,
                      ogDescription: prev.description,
                      ogImageAlt: prev.title,
                      twitterTitle: prev.title,
                      twitterDescription: prev.description,
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  Mirror Meta Title &amp; Description
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">og:title</label>
                  <input
                    type="text"
                    maxLength={160}
                    value={draftPage.ogTitle}
                    onChange={(e) => setDraftPage({ ...draftPage, ogTitle: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">og:type</label>
                  <select
                    value={draftPage.ogType}
                    onChange={(e) =>
                      setDraftPage({
                        ...draftPage,
                        ogType: e.target.value as SeoPageConfig['ogType'],
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="website">website</option>
                    <option value="article">article</option>
                    <option value="product">product</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">og:description</label>
                <textarea
                  rows={2}
                  maxLength={500}
                  value={draftPage.ogDescription}
                  onChange={(e) => setDraftPage({ ...draftPage, ogDescription: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      og:image URL (blank = Global Default)
                    </label>
                    <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-orange-600 hover:text-orange-700 cursor-pointer">
                      <Upload className="w-3 h-3" />
                      {uploadingTarget === 'page-og' ? 'Uploading...' : 'Upload Image'}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml"
                        onChange={handleUploadPageOgImage}
                        disabled={uploadingTarget !== null}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    maxLength={400}
                    placeholder={draftGlobal.defaultOgImage}
                    value={draftPage.ogImage}
                    onChange={(e) => setDraftPage({ ...draftPage, ogImage: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">og:image:alt</label>
                  <input
                    type="text"
                    maxLength={200}
                    value={draftPage.ogImageAlt}
                    onChange={(e) => setDraftPage({ ...draftPage, ogImageAlt: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">twitter:card</label>
                  <select
                    value={draftPage.twitterCard}
                    onChange={(e) =>
                      setDraftPage({
                        ...draftPage,
                        twitterCard: e.target.value as SeoPageConfig['twitterCard'],
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    <option value="summary_large_image">summary_large_image</option>
                    <option value="summary">summary</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">twitter:title</label>
                  <input
                    type="text"
                    maxLength={160}
                    value={draftPage.twitterTitle}
                    onChange={(e) => setDraftPage({ ...draftPage, twitterTitle: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    twitter:image (optional)
                  </label>
                  <input
                    type="text"
                    maxLength={400}
                    placeholder={effectiveOgImage}
                    value={draftPage.twitterImage}
                    onChange={(e) => setDraftPage({ ...draftPage, twitterImage: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  twitter:description
                </label>
                <textarea
                  rows={2}
                  maxLength={500}
                  value={draftPage.twitterDescription}
                  onChange={(e) =>
                    setDraftPage({ ...draftPage, twitterDescription: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            {/* 4. Structured Data, Sitemap & Custom FAQs */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                4. Structured Data (JSON-LD), Sitemap &amp; Sitelink Signals
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Primary Schema @type
                  </label>
                  <select
                    value={draftPage.schemaType}
                    onChange={(e) =>
                      setDraftPage({
                        ...draftPage,
                        schemaType: e.target.value as SeoSchemaType,
                      })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    {SCHEMA_TYPE_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Offer Price (for Product/Software)
                  </label>
                  <input
                    type="text"
                    maxLength={32}
                    placeholder="64.00"
                    value={draftPage.schemaPrice}
                    onChange={(e) => setDraftPage({ ...draftPage, schemaPrice: e.target.value })}
                    className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">Currency</label>
                  <input
                    type="text"
                    maxLength={8}
                    placeholder="USD"
                    value={draftPage.schemaPriceCurrency}
                    onChange={(e) =>
                      setDraftPage({ ...draftPage, schemaPriceCurrency: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2 border-t border-slate-100 items-center">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draftPage.includeInSitemap}
                    onChange={(e) =>
                      setDraftPage({ ...draftPage, includeInSitemap: e.target.checked })
                    }
                    className="rounded border-slate-300"
                  />
                  Include in sitemap.xml
                </label>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-600">Priority</label>
                  <select
                    value={draftPage.sitemapPriority}
                    onChange={(e) =>
                      setDraftPage({ ...draftPage, sitemapPriority: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 text-xs font-mono border border-slate-200 rounded-lg bg-white"
                  >
                    {['1.0', '0.9', '0.8', '0.7', '0.6', '0.5', '0.4', '0.3', '0.2', '0.1'].map(
                      (p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold text-slate-600">
                    Change Frequency
                  </label>
                  <select
                    value={draftPage.sitemapChangefreq}
                    onChange={(e) =>
                      setDraftPage({
                        ...draftPage,
                        sitemapChangefreq: e.target.value as SeoChangeFreq,
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-white"
                  >
                    {CHANGEFREQ_OPTIONS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draftPage.includeInSitelinks}
                    onChange={(e) =>
                      setDraftPage({ ...draftPage, includeInSitelinks: e.target.checked })
                    }
                    className="rounded border-slate-300"
                  />
                  Priority Sitelink
                </label>
              </div>

              {/* FAQPage Schema Builder */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      FAQPage JSON-LD Questions ({draftPage.customFaqs.length} / 15)
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Injected automatically into Google Rich Snippets &amp; AI citation graphs.
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={draftPage.customFaqs.length >= 15}
                    onClick={() =>
                      setDraftPage((prev) => ({
                        ...prev,
                        customFaqs: [...prev.customFaqs, { question: '', answer: '' }],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer disabled:opacity-50"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add FAQ
                  </button>
                </div>

                {draftPage.customFaqs.map((faq, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-slate-500">FAQ #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraftPage((prev) => ({
                            ...prev,
                            customFaqs: prev.customFaqs.filter((_, i) => i !== idx),
                          }))
                        }
                        className="text-red-600 hover:text-red-700 p-1 cursor-pointer"
                        aria-label="Remove FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      maxLength={300}
                      placeholder="Question..."
                      value={faq.question}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraftPage((prev) => {
                          const next = [...prev.customFaqs];
                          next[idx] = { ...next[idx], question: val };
                          return { ...prev, customFaqs: next };
                        });
                      }}
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                    />
                    <textarea
                      rows={2}
                      maxLength={1200}
                      placeholder="Direct factual answer..."
                      value={faq.answer}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraftPage((prev) => {
                          const next = [...prev.customFaqs];
                          next[idx] = { ...next[idx], answer: val };
                          return { ...prev, customFaqs: next };
                        });
                      }}
                      className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DOMAIN, GLOBAL SCHEMA & SITELINKS */}
      {activeTab === 'global' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-slate-700" />
                <h2 className="text-sm font-bold text-slate-900">
                  Canonical Domain, Verification &amp; Organization Schema
                </h2>
              </div>
              <button
                type="button"
                onClick={handleSaveGlobal}
                disabled={isSaving}
                className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                {isSaving ? 'Saving...' : 'Save Global Settings'}
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Primary Canonical Base Domain (controls canonical URLs, sitemap.xml, robots.txt &amp; Schema)
              </label>
              <input
                type="text"
                maxLength={200}
                value={draftGlobal.canonicalBaseUrl}
                onChange={(e) =>
                  setDraftGlobal({ ...draftGlobal, canonicalBaseUrl: e.target.value })
                }
                className="w-full px-3.5 py-2 text-sm font-mono border border-slate-200 rounded-lg"
              />
              <div className="flex flex-wrap gap-2 pt-1">
                {['https://upsellity.com', 'https://www.upsellity.site'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() =>
                      setDraftGlobal({
                        ...draftGlobal,
                        canonicalBaseUrl: preset,
                        logoUrl: draftGlobal.logoUrl.startsWith('/api/seo/media/')
                          ? draftGlobal.logoUrl
                          : `${preset}/favicon.svg`,
                        defaultOgImage: draftGlobal.defaultOgImage.startsWith('/api/seo/media/')
                          ? draftGlobal.defaultOgImage
                          : `${preset}/og-image.jpg`,
                      })
                    }
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-mono cursor-pointer ${
                      draftGlobal.canonicalBaseUrl === preset
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Use {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand Site Icon / Google SERP Favicon Upload Section */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-orange-600" />
                    <h3 className="text-xs font-bold text-slate-900">
                      Google Search Left Icon (Site Favicon &amp; Brand Logo)
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    Google displays a letter badge (like &quot;U&quot;) until it crawls a square favicon at least 48×48px. Upload any PNG, JPG, WebP, SVG, or ICO — raster icons are automatically formatted as a crisp 192×192px square PNG and served across <code className="font-mono">/favicon.ico</code>, <code className="font-mono">&lt;link rel=&quot;icon&quot;&gt;</code>, and <code className="font-mono">Organization.logo</code>.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3 shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden p-2">
                    <img
                      src={draftGlobal.logoUrl || '/favicon.svg'}
                      alt="Uploaded Brand Favicon Preview"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/favicon.svg';
                      }}
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      SERP Circle View
                    </span>
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-white border border-slate-200 rounded-full">
                      <img
                        src={draftGlobal.logoUrl || '/favicon.svg'}
                        alt=""
                        className="w-4 h-4 rounded-full object-contain"
                      />
                      <span className="text-[11px] font-medium text-slate-800">
                        {draftGlobal.siteName || 'UpsellityAI'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      {uploadingTarget === 'favicon'
                        ? 'Uploading & Publishing...'
                        : 'Upload Site Icon Image'}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml,.ico"
                        onChange={handleUploadSiteFavicon}
                        disabled={uploadingTarget !== null || isSaving}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setDraftGlobal((prev) => ({
                          ...prev,
                          logoUrl: `${effectiveBaseUrl}/favicon.svg`,
                        }))
                      }
                      className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      Use Default Logo
                    </button>
                  </div>
                  <input
                    type="text"
                    maxLength={300}
                    placeholder={`${effectiveBaseUrl}/favicon.svg`}
                    value={draftGlobal.logoUrl}
                    onChange={(e) => setDraftGlobal({ ...draftGlobal, logoUrl: e.target.value })}
                    className="w-full px-3 py-1.5 text-[11px] font-mono bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">Site Name</label>
                <input
                  type="text"
                  maxLength={120}
                  value={draftGlobal.siteName}
                  onChange={(e) => setDraftGlobal({ ...draftGlobal, siteName: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Organization Name
                </label>
                <input
                  type="text"
                  maxLength={120}
                  value={draftGlobal.organizationName}
                  onChange={(e) =>
                    setDraftGlobal({ ...draftGlobal, organizationName: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Google Search Console Verification Token
                </label>
                <input
                  type="text"
                  maxLength={200}
                  placeholder="google-site-verification content..."
                  value={draftGlobal.googleSiteVerification}
                  onChange={(e) =>
                    setDraftGlobal({ ...draftGlobal, googleSiteVerification: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Bing Webmaster Verification Token
                </label>
                <input
                  type="text"
                  maxLength={200}
                  placeholder="msvalidate.01 content..."
                  value={draftGlobal.bingSiteVerification}
                  onChange={(e) =>
                    setDraftGlobal({ ...draftGlobal, bingSiteVerification: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="block text-xs font-semibold text-slate-700">
                    Default OG Share Image (1200×630)
                  </label>
                  <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-orange-600 hover:text-orange-700 cursor-pointer">
                    <Upload className="w-3 h-3" />
                    {uploadingTarget === 'global-og' ? 'Uploading...' : 'Upload'}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      onChange={handleUploadGlobalOgImage}
                      disabled={uploadingTarget !== null || isSaving}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  maxLength={300}
                  value={draftGlobal.defaultOgImage}
                  onChange={(e) =>
                    setDraftGlobal({ ...draftGlobal, defaultOgImage: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Organization Contact Email
                </label>
                <input
                  type="text"
                  maxLength={160}
                  value={draftGlobal.contactEmail}
                  onChange={(e) =>
                    setDraftGlobal({ ...draftGlobal, contactEmail: e.target.value })
                  }
                  className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Organization Description
              </label>
              <textarea
                rows={2}
                maxLength={600}
                value={draftGlobal.organizationDescription}
                onChange={(e) =>
                  setDraftGlobal({ ...draftGlobal, organizationDescription: e.target.value })
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Social / Authority Links (sameAs JSON-LD, one URL per line)
              </label>
              <textarea
                rows={3}
                value={draftGlobal.sameAs.join('\n')}
                onChange={(e) =>
                  setDraftGlobal({
                    ...draftGlobal,
                    sameAs: e.target.value.split('\n').map((s) => s.trim()),
                  })
                }
                className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          {/* Sitelinks Priority Ordering Panel */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Google Sitelinks Navigation Order (SiteNavigationElement JSON-LD)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Controls structured navigation links emitted to Googlebot across every route.
                </p>
              </div>
              <button
                type="button"
                disabled={draftGlobal.sitelinks.length >= 20}
                onClick={() =>
                  setDraftGlobal((prev) => ({
                    ...prev,
                    sitelinks: [
                      ...prev.sitelinks,
                      {
                        name: 'New Sitelink',
                        path: '/features',
                        enabled: true,
                        order: prev.sitelinks.length + 1,
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer disabled:opacity-50"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Link
              </button>
            </div>

            <div className="space-y-2.5 max-h-[62vh] overflow-y-auto pr-1">
              {draftGlobal.sitelinks.map((sl, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5"
                >
                  <input
                    type="checkbox"
                    checked={sl.enabled}
                    onChange={(e) => updateSitelink(idx, { enabled: e.target.checked })}
                    className="rounded border-slate-300 shrink-0"
                  />
                  <span className="text-xs font-mono tabular-nums text-slate-500 w-5 shrink-0">
                    {idx + 1}.
                  </span>
                  <input
                    type="text"
                    maxLength={80}
                    value={sl.name}
                    onChange={(e) => updateSitelink(idx, { name: e.target.value })}
                    placeholder="Link label"
                    className="flex-1 min-w-0 px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                  />
                  <input
                    type="text"
                    maxLength={200}
                    value={sl.path}
                    onChange={(e) => updateSitelink(idx, { path: e.target.value })}
                    placeholder="/path"
                    className="w-36 px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-200 rounded-lg"
                  />
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveSitelink(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-30 cursor-pointer"
                      aria-label="Move up"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSitelink(idx, 1)}
                      disabled={idx === draftGlobal.sitelinks.length - 1}
                      className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-30 cursor-pointer"
                      aria-label="Move down"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDraftGlobal((prev) => ({
                          ...prev,
                          sitelinks: prev.sitelinks.filter((_, i) => i !== idx),
                        }))
                      }
                      className="p-1.5 rounded border border-slate-200 bg-white text-red-600 hover:bg-red-50 cursor-pointer"
                      aria-label="Remove sitelink"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={handleSaveGlobal}
                disabled={isSaving}
                className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                {isSaving ? 'Saving...' : 'Publish Domain & Sitelinks'}
              </button>
            </div>
          </div>

          {/* AI Search (NLWeb / llms.txt), Segmented Image Sitemaps & IndexNow Automation */}
          <div className="lg:col-span-12 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-orange-600" />
                  <h2 className="text-sm font-bold text-slate-900">
                    NLWeb AI Agent Search, llms.txt, Segmented Image Sitemaps &amp; IndexNow
                  </h2>
                </div>
                <p className="text-xs text-slate-500">
                  Segmented XML sitemaps with image tags auto-update on every publish and notify Bing, Yandex &amp; IndexNow search engines automatically.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={loadDiagnostics}
                  className="px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Refresh Status
                </button>
                <button
                  type="button"
                  onClick={handlePingIndexNow}
                  disabled={isPingingIndexNow}
                  className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  {isPingingIndexNow ? 'Notifying IndexNow...' : 'Ping IndexNow Search Engines'}
                </button>
              </div>
            </div>

            {diagnostics?.lastIndexNowStatus && (
              <div
                className={`p-3.5 rounded-xl border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                  diagnostics.lastIndexNowStatus.ok
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-amber-50 border-amber-200 text-amber-800'
                }`}
              >
                <span>{diagnostics.lastIndexNowStatus.message}</span>
                <span className="font-mono text-[11px] shrink-0">
                  {new Date(diagnostics.lastIndexNowStatus.submittedAt).toLocaleString()}
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { label: 'Master XML Sitemap Index', path: '/sitemap.xml', meta: 'Indexes all 4 sitemaps' },
                {
                  label: 'Platform Pages Sitemap (+Images)',
                  path: '/sitemap-pages.xml',
                  meta: diagnostics ? `${diagnostics.counts.core} core URLs` : 'Core routes',
                },
                {
                  label: 'Conversion Pillars / Products (+Images)',
                  path: '/sitemap-products.xml',
                  meta: diagnostics ? `${diagnostics.counts.pillar} pillar URLs` : '11 OS pillars',
                },
                {
                  label: 'Help Center & Guides (+Images)',
                  path: '/sitemap-guides.xml',
                  meta: diagnostics ? `${diagnostics.counts.help} guide URLs` : 'Help & guides',
                },
                {
                  label: 'Legal & Compliance (+Images)',
                  path: '/sitemap-legal.xml',
                  meta: diagnostics ? `${diagnostics.counts.legal} legal URLs` : 'Legal routes',
                },
                { label: 'Robots.txt Directives', path: '/robots.txt', meta: 'Crawlers & AI agents' },
                { label: 'llms.txt (AI Overview)', path: '/llms.txt', meta: 'Concise AI summary' },
                { label: 'llms-full.txt (Full Knowledge)', path: '/llms-full.txt', meta: 'Full specs & FAQs' },
                { label: 'NLWeb Discovery Manifest', path: '/.well-known/nlweb.json', meta: 'NLWeb v1.0 JSON' },
                {
                  label: 'NLWeb Natural Language /ask',
                  path: '/ask?query=express+checkout',
                  meta: 'Schema.org + SSE',
                },
                { label: 'MCP JSON-RPC Server', path: '/mcp', meta: 'ask_upsellity tool' },
                {
                  label: 'IndexNow Verification Key',
                  path: `/${diagnostics?.indexNowKey || '95517bf84ffd436da971fa90f2978842'}.txt`,
                  meta: 'Bing / Yandex verification',
                },
              ].map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-slate-300 transition flex items-center justify-between gap-3 group"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 truncate">{item.label}</p>
                    <p className="text-[11px] font-mono text-slate-500 truncate">{item.path}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{item.meta}</p>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BULK DESIRED FORMAT (CSV / JSON) */}
      {activeTab === 'bulk' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-slate-700" />
                <h2 className="text-sm font-bold text-slate-900">
                  Bulk SEO Metadata Import &amp; Export (CSV or JSON)
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                Download your current site SEO matrix as CSV (Excel/Sheets) or JSON, edit every page column at once, and upload or paste back to publish across all routes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export All CSV
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export All JSON
              </button>
              <label className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                Upload CSV / JSON
                <input
                  type="file"
                  accept=".csv,.json,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700">
              Paste CSV or JSON directly (recognizes columns like path/url, title/meta_title, description/meta_description, keywords, h1, og_title, og_description, og_image, robots, schema_type, priority, changefreq, geo_summary)
            </label>
            <textarea
              rows={8}
              value={bulkInput}
              onChange={(e) => setBulkInput(e.target.value)}
              placeholder={`Example CSV:\npath,title,description,keywords,robots,schemaType,sitemapPriority\n/express-checkout,"Express Checkout | UpsellityAI","1-click D2C checkout...",express checkout,index,SoftwareApplication,0.9\n\nOr JSON array:\n[{ "path": "/pricing", "title": "...", "description": "..." }]`}
              className="w-full px-3.5 py-2.5 text-xs font-mono border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:border-slate-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleParseBulkText}
              className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              Parse &amp; Preview Changes
            </button>

            {bulkPreview && bulkPreview.length > 0 && (
              <button
                type="button"
                onClick={handleApplyBulkPublish}
                disabled={isSaving}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                {isSaving
                  ? 'Publishing Bulk Changes...'
                  : `Apply & Publish ${bulkPreview.length} Page(s)`}
              </button>
            )}
          </div>

          {bulkError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {bulkError}
            </div>
          )}

          {bulkPreview && bulkPreview.length > 0 && (
            <div className="border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold">Path</th>
                    <th className="py-2.5 px-3 font-semibold">Title</th>
                    <th className="py-2.5 px-3 font-semibold">Description</th>
                    <th className="py-2.5 px-3 font-semibold">Schema</th>
                    <th className="py-2.5 px-3 font-semibold">Priority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bulkPreview.map((row) => (
                    <tr key={row.pageId} className="hover:bg-slate-50/70">
                      <td className="py-2 px-3 font-mono text-slate-700 whitespace-nowrap">
                        {row.path}
                      </td>
                      <td className="py-2 px-3 text-slate-900 max-w-xs truncate">{row.title}</td>
                      <td className="py-2 px-3 text-slate-600 max-w-sm truncate">
                        {row.description}
                      </td>
                      <td className="py-2 px-3 font-mono text-slate-600">{row.schemaType}</td>
                      <td className="py-2 px-3 font-mono tabular-nums text-slate-600">
                        {row.sitemapPriority}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
