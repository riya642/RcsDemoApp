import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  currentView: string;
  onNavigate: (view: string) => void;
  viewLabels: Record<string, string>;
  subLabel?: string | null;
  onNavigateParent?: () => void;
  parentView?: string;
  parentLabel?: string;
}

export default function Breadcrumbs({
  currentView,
  onNavigate,
  viewLabels,
  subLabel,
  onNavigateParent,
  parentView,
  parentLabel
}: BreadcrumbsProps) {
  if (currentView === 'home') return null;

  const currentLabel =
    viewLabels[currentView] ||
    currentView
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  const resolvedParentLabel =
    parentLabel ||
    (parentView ? viewLabels[parentView] || parentView : undefined);

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('home');
  };

  const jsonLdItems: Array<{ '@type': string; position: number; name: string; item: string }> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.upsellity.site/'
    }
  ];

  if (parentView && resolvedParentLabel) {
    jsonLdItems.push({
      '@type': 'ListItem',
      position: 2,
      name: resolvedParentLabel,
      item: `https://www.upsellity.site/${parentView}`
    });
    jsonLdItems.push({
      '@type': 'ListItem',
      position: 3,
      name: currentLabel,
      item: `https://www.upsellity.site/${currentView}`
    });
  } else {
    jsonLdItems.push({
      '@type': 'ListItem',
      position: 2,
      name: currentLabel,
      item: `https://www.upsellity.site/${currentView}`
    });
    if (subLabel) {
      jsonLdItems.push({
        '@type': 'ListItem',
        position: 3,
        name: subLabel,
        item:
          typeof window !== 'undefined'
            ? window.location.href
            : `https://www.upsellity.site/${currentView}`
      });
    }
  }

  return (
    <nav
      aria-label={`Breadcrumb for ${subLabel || currentLabel}`}
      className="flex items-center gap-2 pl-1 py-2 text-xs font-semibold text-slate-500 mb-0 bg-slate-50/70 border border-slate-100 rounded-lg px-3.5 max-w-fit"
    >
      {/* HTML Structured Data for JSON-LD breadcrumbs directly in the component stream */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: jsonLdItems
          })
        }}
      />

      <ol className="flex items-center gap-2 list-none m-0 p-0 flex-wrap" aria-label="Breadcrumbs List">
        <li className="inline-flex items-center">
          <a
            href="/"
            onClick={handleHomeClick}
            className="inline-flex items-center gap-1 hover:text-orange-500 hover:underline transition-colors cursor-pointer"
            aria-label="Navigate back to Home page"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Home</span>
          </a>
        </li>

        {parentView && resolvedParentLabel && (
          <>
            <li className="inline flex items-center" aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            </li>
            <li className="inline-flex items-center">
              <a
                href={`/${parentView}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(parentView);
                }}
                className="hover:text-orange-500 hover:underline transition-colors cursor-pointer"
              >
                {resolvedParentLabel}
              </a>
            </li>
          </>
        )}

        <li className="inline flex items-center" aria-hidden="true">
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
        </li>

        <li className="inline-flex items-center">
          {subLabel ? (
            <button
              type="button"
              onClick={() => {
                if (onNavigateParent) {
                  onNavigateParent();
                } else {
                  onNavigate(currentView);
                }
              }}
              className="hover:text-orange-500 hover:underline transition-colors cursor-pointer"
            >
              {currentLabel}
            </button>
          ) : (
            <span
              className="text-slate-800 font-bold"
              aria-current="page"
              aria-label={`Current location: ${currentLabel}`}
            >
              {currentLabel}
            </span>
          )}
        </li>

        {subLabel && (
          <>
            <li className="inline flex items-center" aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            </li>
            <li className="inline-flex items-center">
              <span
                className="text-slate-800 font-bold"
                aria-current="page"
                aria-label={`Current location: ${subLabel}`}
              >
                {subLabel}
              </span>
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}
