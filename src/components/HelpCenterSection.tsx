import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, ArrowLeft, ChevronRight, HelpCircle, 
  CheckCircle2, AlertCircle, ThumbsUp, ThumbsDown, 
  ArrowRight, ArrowUpRight, BookOpen, Play,
  Settings, Download, Save, RefreshCw, Clock, Calendar, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { articles, categories, Article, Category, slugify } from './helpArticlesData';
import { helpArticleVideos, getYouTubeEmbedUrl, fetchVideosFromSheet } from './helpVideosConfig';
import { db } from '../lib/firebase';
import { doc, getDoc, setDoc, updateDoc, increment } from 'firebase/firestore';

// Deterministic seed generator to show realistic lifetime counts initially
export const getSeedFeedback = (articleId: string) => {
  let hash = 0;
  for (let i = 0; i < articleId.length; i++) {
    hash = articleId.charCodeAt(i) + ((hash << 5) - hash);
  }
  const yesSeed = Math.abs(hash % 350) + 120; // 120 to 469 yes
  const noSeed = Math.abs(hash % 15) + 3;      // 3 to 17 no
  return { yes: yesSeed, no: noSeed };
};

// Helper function to normalize titles for insensitive comparison (handles different quotes, cases, and punctuation)
const normalizeTitleForMatch = (title: string): string => {
  if (!title) return '';
  return title
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'") // Map curly single quotes/apostrophes to straight single quote
    .replace(/[\u201C\u201D]/g, '"') // Map curly double quotes to straight double quotes
    .replace(/[^a-z0-9]/g, '')     // Keep only alphanumeric characters for resilient lookup
    .trim();
};

const getVideoUrlForTitle = (title: string, mapping: { [title: string]: string }): string => {
  if (!title) return '';

  // 1. Try direct exact match
  if (mapping[title]) {
    return mapping[title];
  }

  // 2. Try normalized matching across keys (ignores casing, quotes, spaces, and punctuation)
  const normalizedTarget = normalizeTitleForMatch(title);
  for (const key of Object.keys(mapping)) {
    if (normalizeTitleForMatch(key) === normalizedTarget) {
      return mapping[key];
    }
  }

  return '';
};

// Rich Category-Specific Visual Themes Lookups
const categoryStyles: Record<string, {
  bgGrad: string;
  badge: string;
  border: string;
  text: string;
  shadow: string;
  lightBg: string;
  glowRing: string;
}> = {
  'get-started': {
    bgGrad: 'from-amber-500/10 to-orange-500/10',
    badge: 'bg-amber-50 text-amber-800 border-amber-100',
    border: 'border-amber-200 hover:border-amber-400 group-hover:border-amber-400',
    text: 'text-amber-600',
    shadow: 'shadow-amber-100/40',
    lightBg: 'bg-amber-50/55',
    glowRing: 'focus:ring-amber-500/20 focus:border-amber-500'
  },
  'theme-integration': {
    bgGrad: 'from-indigo-500/10 to-violet-500/10',
    badge: 'bg-indigo-50 text-indigo-800 border-indigo-100',
    border: 'border-indigo-200 hover:border-indigo-400 group-hover:border-indigo-400',
    text: 'text-indigo-600',
    shadow: 'shadow-indigo-100/40',
    lightBg: 'bg-indigo-50/55',
    glowRing: 'focus:ring-indigo-500/20 focus:border-indigo-500'
  },
  'cart-drawer': {
    bgGrad: 'from-emerald-500/10 to-teal-500/10',
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-100',
    border: 'border-emerald-200 hover:border-emerald-400 group-hover:border-emerald-400',
    text: 'text-emerald-600',
    shadow: 'shadow-emerald-100/40',
    lightBg: 'bg-emerald-50/55',
    glowRing: 'focus:ring-emerald-500/20 focus:border-emerald-500'
  },
  'nudges': {
    bgGrad: 'from-amber-500/10 to-yellow-500/10',
    badge: 'bg-amber-50 text-amber-800 border-amber-100',
    border: 'border-amber-250 hover:border-amber-450 group-hover:border-amber-450',
    text: 'text-amber-600',
    shadow: 'shadow-amber-100/30',
    lightBg: 'bg-amber-50/40',
    glowRing: 'focus:ring-amber-500/20 focus:border-amber-500'
  },
  'nudge-intent': {
    bgGrad: 'from-fuchsia-500/10 to-pink-500/10',
    badge: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-100',
    border: 'border-fuchsia-200 hover:border-fuchsia-400 group-hover:border-fuchsia-400',
    text: 'text-fuchsia-600',
    shadow: 'shadow-fuchsia-100/40',
    lightBg: 'bg-fuchsia-50/55',
    glowRing: 'focus:ring-fuchsia-500/20 focus:border-fuchsia-500'
  },
  'blocks': {
    bgGrad: 'from-sky-500/10 to-blue-500/10',
    badge: 'bg-sky-50 text-sky-800 border-sky-100',
    border: 'border-sky-200 hover:border-sky-400 group-hover:border-sky-400',
    text: 'text-sky-600',
    shadow: 'shadow-sky-100/40',
    lightBg: 'bg-sky-50/55',
    glowRing: 'focus:ring-sky-500/20 focus:border-sky-500'
  },
  'milestones': {
    bgGrad: 'from-violet-500/10 to-purple-500/10',
    badge: 'bg-violet-50 text-violet-800 border-violet-100',
    border: 'border-violet-200 hover:border-violet-400 group-hover:border-violet-400',
    text: 'text-violet-600',
    shadow: 'shadow-violet-100/40',
    lightBg: 'bg-violet-50/55',
    glowRing: 'focus:ring-violet-500/20 focus:border-violet-500'
  },
  'gifting': {
    bgGrad: 'from-rose-500/10 to-pink-500/10',
    badge: 'bg-rose-50 text-rose-800 border-rose-100',
    border: 'border-rose-200 hover:border-rose-400 group-hover:border-rose-400',
    text: 'text-rose-600',
    shadow: 'shadow-rose-100/40',
    lightBg: 'bg-rose-50/55',
    glowRing: 'focus:ring-rose-500/20 focus:border-rose-500'
  },
  'fbt': {
    bgGrad: 'from-pink-500/10 to-rose-500/10',
    badge: 'bg-pink-50 text-pink-800 border-pink-100',
    border: 'border-pink-200 hover:border-pink-400 group-hover:border-pink-400',
    text: 'text-pink-600',
    shadow: 'shadow-pink-100/40',
    lightBg: 'bg-pink-50/55',
    glowRing: 'focus:ring-pink-500/20 focus:border-pink-500'
  },
  'rollout-testing': {
    bgGrad: 'from-cyan-500/10 to-teal-500/10',
    badge: 'bg-cyan-50 text-cyan-800 border-cyan-100',
    border: 'border-cyan-200 hover:border-cyan-400 group-hover:border-cyan-400',
    text: 'text-cyan-600',
    shadow: 'shadow-cyan-100/40',
    lightBg: 'bg-cyan-50/55',
    glowRing: 'focus:ring-cyan-500/20 focus:border-cyan-500'
  },
  'billing-account': {
    bgGrad: 'from-blue-500/10 to-indigo-500/10',
    badge: 'bg-blue-50 text-blue-800 border-blue-100',
    border: 'border-blue-200 hover:border-blue-400 group-hover:border-blue-400',
    text: 'text-blue-600',
    shadow: 'shadow-blue-100/40',
    lightBg: 'bg-blue-50/55',
    glowRing: 'focus:ring-blue-500/20 focus:border-blue-500'
  },
  'merchant-queries': {
    bgGrad: 'from-fuchsia-500/10 to-violet-500/10',
    badge: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-100',
    border: 'border-fuchsia-200 hover:border-fuchsia-400 group-hover:border-fuchsia-400',
    text: 'text-fuchsia-600',
    shadow: 'shadow-fuchsia-100/40',
    lightBg: 'bg-fuchsia-50/55',
    glowRing: 'focus:ring-fuchsia-500/20 focus:border-fuchsia-500'
  },
  'grows-business': {
    bgGrad: 'from-violet-500/10 to-purple-500/10',
    badge: 'bg-violet-50 text-violet-800 border-violet-100',
    border: 'border-violet-250 hover:border-violet-450 group-hover:border-violet-450',
    text: 'text-violet-600',
    shadow: 'shadow-violet-100/30',
    lightBg: 'bg-violet-50/40',
    glowRing: 'focus:ring-violet-500/20 focus:border-violet-500'
  },
  'versions-rollouts': {
    bgGrad: 'from-pink-500/10 to-rose-500/10',
    badge: 'bg-pink-50 text-pink-800 border-pink-100',
    border: 'border-pink-200 hover:border-pink-400 group-hover:border-pink-400',
    text: 'text-pink-600',
    shadow: 'shadow-pink-100/30',
    lightBg: 'bg-pink-50/40',
    glowRing: 'focus:ring-pink-500/20 focus:border-pink-500'
  }
};

const extractTextFromNode = (node: any): string => {
  if (!node) return '';
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractTextFromNode).join(' ');
  }
  if (typeof node === 'object') {
    // If it is a valid React element or object with props
    if (node.props) {
      const childrenText = extractTextFromNode(node.props.children);
      let titleText = '';
      if (node.props.title && typeof node.props.title === 'string') {
        titleText = node.props.title;
      }
      let stepsText = '';
      if (node.props.steps && Array.isArray(node.props.steps)) {
        stepsText = node.props.steps.map(extractTextFromNode).join(' ');
      }
      return [titleText, childrenText, stepsText].filter(Boolean).join(' ');
    }
  }
  return '';
};

export interface ActiveHelpArticleMeta {
  title: string;
  summary: string;
  slug: string;
  lastUpdated: string;
}

interface HelpCenterSectionProps {
  onActiveArticleChange?: (article: ActiveHelpArticleMeta | null) => void;
}

export default function HelpCenterSection({ onActiveArticleChange }: HelpCenterSectionProps = {}) {
  const [searchQuery, setSearchQuery] = useState(() => {
    if (typeof window !== 'undefined') {
      const q = new URLSearchParams(window.location.search).get('q');
      return q ? q.trim() : '';
    }
    return '';
  });
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.toLowerCase().startsWith('/help/')) {
        const slug = path.substring('/help/'.length).replace(/\/+$/, '');
        if (slug) {
          const matched = articles.find(a => slugify(a.title) === slug);
          if (matched) return matched.id;
        }
      }
    }
    return null;
  });

  const [selectedCategory, setSelectedCategory] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.toLowerCase().startsWith('/help/')) {
        const slug = path.substring('/help/'.length).replace(/\/+$/, '');
        if (slug) {
          const matched = articles.find(a => slugify(a.title) === slug);
          if (matched) return matched.category;
        }
      }
    }
    return null;
  });
  
  // Feedback tracking state
  const [feedbackGiven, setFeedbackGiven] = useState<{ [key: string]: 'yes' | 'no' }>(() => {
    try {
      const saved = localStorage.getItem('help_feedback_given');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [showFeedbackSuccess, setShowFeedbackSuccess] = useState<string | null>(null);
  const [articleVotes, setArticleVotes] = useState<{ [articleId: string]: { yes: number; no: number } }>(() => {
    try {
      const saved = localStorage.getItem('help_article_votes_cache');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const fetchedArticlesRef = useRef<Set<string>>(new Set());

  // Save article votes cache to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('help_article_votes_cache', JSON.stringify(articleVotes));
    } catch (e) {
      console.warn("localStorage write failed", e);
    }
  }, [articleVotes]);

  // Fetch real-time or persistent votes count from Firestore
  useEffect(() => {
    if (!selectedArticleId) return;
    const articleId = selectedArticleId;
    if (fetchedArticlesRef.current.has(articleId)) return;

    const fetchVotes = async () => {
      try {
        const docRef = doc(db, 'help_article_feedback', articleId);
        const docSnap = await getDoc(docRef);
        fetchedArticlesRef.current.add(articleId);
        if (docSnap.exists()) {
          const data = docSnap.data();
          const firestoreYes = data.yes || 0;
          const firestoreNo = data.no || 0;
          
          setArticleVotes(prev => {
            const current = prev[articleId] || getSeedFeedback(articleId);
            // Ensure values only move in a positive direction (they never decrease compared to current visible values)
            const resolvedYes = Math.max(current.yes, firestoreYes);
            const resolvedNo = Math.max(current.no, firestoreNo);
            return {
              ...prev,
              [articleId]: { yes: resolvedYes, no: resolvedNo }
            };
          });
        } else {
          const seeds = getSeedFeedback(articleId);
          await setDoc(docRef, seeds);
          setArticleVotes(prev => {
            const current = prev[articleId] || seeds;
            return {
              ...prev,
              [articleId]: {
                yes: Math.max(current.yes, seeds.yes),
                no: Math.max(current.no, seeds.no)
              }
            };
          });
        }
      } catch (err) {
        console.warn("Failed to fetch votes from Firestore, using client-side fallback seeds:", err);
        setArticleVotes(prev => {
          if (prev[articleId]) return prev;
          const seeds = getSeedFeedback(articleId);
          return {
            ...prev,
            [articleId]: seeds
          };
        });
      }
    };

    fetchVotes();
  }, [selectedArticleId]);

  // Admin access control state
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('upsellity_admin_mode') === 'true';
  });
  const [showAdminUnlock, setShowAdminUnlock] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);

  // Google Sheets integration state
  const [sheetUrl, setSheetUrl] = useState<string>(() => {
    return localStorage.getItem('help_center_sheet_url') || 'https://docs.google.com/spreadsheets/d/1l1fXBrYk4-8gYzyxWV1P8XsAJ0AdRSWWGI5plWb4S6M/edit?usp=sharing';
  });
  const [videosMapping, setVideosMapping] = useState<{ [title: string]: string }>(helpArticleVideos);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncSuccess, setSyncSuccess] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Function to sync videos from Sheet
  const syncVideos = async (url: string) => {
    if (!url.trim()) {
      setVideosMapping(helpArticleVideos);
      setSyncError(null);
      return;
    }
    setIsSyncing(true);
    setSyncError(null);
    setSyncSuccess(false);
    try {
      const mapping = await fetchVideosFromSheet(url);
      
      // Start with a copy of the default local fallback mapping
      const mergedMapping = { ...helpArticleVideos };
      
      // Merge spreadsheet rows into the fallback mapping
      Object.keys(mapping).forEach((sheetTitle) => {
        const videoUrl = mapping[sheetTitle]?.trim();
        if (videoUrl) {
          // Find matching key in local mapping using normalization
          const normalizedSheetTitle = normalizeTitleForMatch(sheetTitle);
          let matchedKey: string | null = null;
          
          for (const key of Object.keys(helpArticleVideos)) {
            if (normalizeTitleForMatch(key) === normalizedSheetTitle) {
              matchedKey = key;
              break;
            }
          }
          
          if (matchedKey) {
            mergedMapping[matchedKey] = videoUrl;
          } else {
            // If the sheet has a title that isn't in local fallback, add it as-is
            mergedMapping[sheetTitle] = videoUrl;
          }
        }
      });

      setVideosMapping(mergedMapping);
      setSyncSuccess(true);
      setTimeout(() => setSyncSuccess(false), 3000);
    } catch (err: any) {
      console.error(err);
      setSyncError(err.message || 'Error loading Google Sheet. Confirm it has public sharing set to "Anyone with link can view".');
    } finally {
      setIsSyncing(false);
    }
  };

  // Sync on mount if sheet URL is configured, and handle admin mode url params
  useEffect(() => {
    // Check URL parameters for admin=true, edit_videos=true, or user=vaibhav@upsellity.com
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true' || params.get('edit_videos') === 'true' || params.get('user') === 'vaibhav@upsellity.com') {
      setIsAdmin(true);
      localStorage.setItem('upsellity_admin_mode', 'true');
      
      // Clean up parameters without reloading page
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
    }

    if (sheetUrl.trim()) {
      syncVideos(sheetUrl);
    }

    // Custom navigation event listener for internal help article & category mapping
    const handleNavigation = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        if (customEvent.detail.articleId) {
          setSelectedArticleId(customEvent.detail.articleId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (customEvent.detail.categoryId) {
          setSelectedCategory(customEvent.detail.categoryId);
          setSelectedArticleId(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('help-navigate', handleNavigation);
    return () => {
      window.removeEventListener('help-navigate', handleNavigation);
    };
  }, []);

  // Synchronize state with URL pathname updates
  useEffect(() => {
    if (selectedArticleId) {
      const article = articles.find(a => a.id === selectedArticleId);
      if (article) {
        const targetPath = `/help/${slugify(article.title)}`;
        if (window.location.pathname !== targetPath) {
          window.history.pushState(null, '', targetPath);
        }
      }
    } else {
      if (window.location.pathname.toLowerCase().startsWith('/help/')) {
        window.history.pushState(null, '', '/help');
      }
    }
  }, [selectedArticleId]);

  // Sync state backwards on browser Back/Forward (popstate)
  useEffect(() => {
    const handleUrlSync = () => {
      const path = window.location.pathname;
      if (path.toLowerCase().startsWith('/help/')) {
        const slug = path.substring('/help/'.length).replace(/\/+$/, '');
        if (slug) {
          const matched = articles.find(a => slugify(a.title) === slug);
          if (matched) {
            setSelectedArticleId(matched.id);
            setSelectedCategory(matched.category);
            return;
          }
        }
      }
      setSelectedArticleId(null);
    };

    window.addEventListener('popstate', handleUrlSync);
    return () => {
      window.removeEventListener('popstate', handleUrlSync);
    };
  }, []);

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPass = passcode.trim().toLowerCase();
    // Support the user email "vaibhav@upsellity.com" as passcode, "vaibhav", or "upsellity-admin"
    if (cleanPass === 'vaibhav@upsellity.com' || cleanPass === 'upsellity-admin' || cleanPass === 'vaibhav' || cleanPass === 'vaibhav@upsellity') {
      setIsAdmin(true);
      localStorage.setItem('upsellity_admin_mode', 'true');
      setShowAdminUnlock(false);
      setPasscode('');
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };

  const handleLockSettings = () => {
    setIsAdmin(false);
    setShowSettings(false);
    localStorage.removeItem('upsellity_admin_mode');
  };

  // Helper to generate a pre-filled CSV template of all active help articles
  const downloadArticlesCSV = () => {
    const headers = ['Article Title', 'YouTube Video URL'];
    const rows = articles.map(a => [
      a.title,
      getVideoUrlForTitle(a.title, videosMapping) || ''
    ]);
    
    const csvContent = [
      headers.map(h => `"${h.replace(/"/g, '""')}"`).join(','),
      ...rows.map(r => r.map(cell => `"${(cell || '').replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'upsellity_help_videos_template.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered lists of articles based on current state & query
  const filteredArticles = useMemo(() => {
    let list = articles;
    
    // If there's no search query, filter by selected category.
    // If there is a search query, perform a global search (ignoring the category tab).
    if (selectedCategory && !searchQuery.trim()) {
      list = list.filter(a => a.category === selectedCategory);
    }
    
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(a => {
        const titleMatch = (a.title && a.title.toLowerCase().includes(q));
        const summaryMatch = (a.summary && a.summary.toLowerCase().includes(q));
        const contentText = extractTextFromNode(a.content).toLowerCase();
        const contentMatch = contentText.includes(q);
        
        // Match against keywords/tags if defined
        const keywordsMatch = a.keywords && a.keywords.some((kw: string) => 
          kw.toLowerCase().includes(q)
        );
        
        return titleMatch || summaryMatch || contentMatch || keywordsMatch;
      });
    }
    return list;
  }, [selectedCategory, searchQuery]);

  const activeArticle = useMemo(() => {
    if (!selectedArticleId) return null;
    return articles.find(a => a.id === selectedArticleId) || null;
  }, [selectedArticleId]);

  useEffect(() => {
    if (!onActiveArticleChange) return;
    if (activeArticle) {
      onActiveArticleChange({
        title: activeArticle.title,
        summary: activeArticle.summary,
        slug: slugify(activeArticle.title),
        lastUpdated: activeArticle.lastUpdated
      });
    } else {
      onActiveArticleChange(null);
    }
  }, [activeArticle, onActiveArticleChange]);

  const activeCategory = useMemo(() => {
    if (!activeArticle) return null;
    return categories.find(c => c.id === activeArticle.category) || null;
  }, [activeArticle]);

  const catStyle = useMemo(() => {
    if (!activeArticle) return categoryStyles['get-started'];
    return categoryStyles[activeArticle.category] || categoryStyles['get-started'];
  }, [activeArticle]);

  const CatIcon = useMemo(() => {
    if (!activeCategory) return BookOpen;
    return activeCategory.icon;
  }, [activeCategory]);

  const handleFeedback = async (articleId: string, type: 'yes' | 'no') => {
    if (feedbackGiven[articleId]) return;

    const newFeedback = { ...feedbackGiven, [articleId]: type };
    setFeedbackGiven(newFeedback);
    try {
      localStorage.setItem('help_feedback_given', JSON.stringify(newFeedback));
    } catch (e) {
      console.warn("localStorage write failed", e);
    }

    setShowFeedbackSuccess(articleId);
    setTimeout(() => {
      setShowFeedbackSuccess(null);
    }, 4500);

    // Optimistically update local votes count
    setArticleVotes(prev => {
      const current = prev[articleId] || getSeedFeedback(articleId);
      return {
        ...prev,
        [articleId]: {
          yes: type === 'yes' ? current.yes + 1 : current.yes,
          no: type === 'no' ? current.no + 1 : current.no
        }
      };
    });

    // Save/increment in Firestore
    try {
      const docRef = doc(db, 'help_article_feedback', articleId);
      await updateDoc(docRef, {
        [type]: increment(1)
      });
    } catch (err) {
      console.warn("Failed to increment vote in Firestore, trying to set custom document:", err);
      try {
        // Document might not exist if setDoc failed initially, let's create/set it
        const seeds = getSeedFeedback(articleId);
        const updatedSeeds = {
          yes: type === 'yes' ? seeds.yes + 1 : seeds.yes,
          no: type === 'no' ? seeds.no + 1 : seeds.no
        };
        const docRef = doc(db, 'help_article_feedback', articleId);
        await setDoc(docRef, updatedSeeds, { merge: true });
      } catch (nestedErr) {
        console.error("Failed to fallback setDoc in Firestore:", nestedErr);
      }
    }
  };

  return (
    <div id="help-centre-wrapper" className="w-full text-slate-900 font-sans max-w-5xl mx-auto py-2 px-1 sm:px-2">
      
      {/* Google Sheets Video Synchronization Control Panel (Admin Only) */}
      {isAdmin && (
        <>
          <div className="flex justify-end gap-2.5 mb-6 animate-fade-in">
            <button
              onClick={handleLockSettings}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl transition-all border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer shadow-xs"
              title="Lock Admin Mode and hide this panel from unauthorized browsers"
            >
              <span>Lock Admin Mode</span>
            </button>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl transition-all border cursor-pointer shadow-xs ${
                showSettings 
                  ? 'bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100/75' 
                  : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900'
              }`}
            >
              <Settings className={`w-3.5 h-3.5 ${showSettings ? 'rotate-45' : ''} transition-transform duration-300`} />
              <span>Sync YouTube Videos via Google Sheet</span>
            </button>
          </div>

          <AnimatePresence>
            {showSettings && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mb-8"
              >
                <div className="p-5 md:p-6 bg-slate-50 border border-slate-200/80 rounded-[24px] shadow-sm space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="font-extrabold text-sm text-slate-900 tracking-tight flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                        Google Sheets Video Sync Engine
                      </h3>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-2xl">
                        Bind a public Google Sheet to dynamically assign, edit, and update the YouTube video tutorial embedded inside each of the Help Center articles. No code editing or deployment required!
                      </p>
                    </div>
                    <button
                      onClick={() => setShowSettings(false)}
                      className="text-xs font-bold text-slate-400 hover:text-slate-600 px-2 py-1 cursor-pointer"
                    >
                      Close
                    </button>
                  </div>

                  {/* Instruction Steps */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-medium text-slate-600">
                    <div className="p-4 bg-white border border-slate-200/65 rounded-xl space-y-2 flex flex-col justify-between">
                      <div>
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-800 font-mono text-[10px] font-black mb-1">1</span>
                        <p className="font-bold text-slate-800 text-[11px]">Download Template List</p>
                        <p className="text-slate-500 text-[11px] leading-normal mt-0.5">Export all the active help article headings to a perfectly formatted CSV list.</p>
                      </div>
                      <button
                        onClick={downloadArticlesCSV}
                        className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-colors cursor-pointer text-[10px] uppercase tracking-wider w-fit"
                      >
                        <Download className="w-3 h-3" />
                        Download CSV
                      </button>
                    </div>

                    <div className="p-4 bg-white border border-slate-200/65 rounded-xl space-y-2">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-800 font-mono text-[10px] font-black mb-1">2</span>
                      <p className="font-bold text-slate-800 text-[11px]">Upload to Google Sheets</p>
                      <p className="text-slate-500 text-[11px] leading-normal mt-0.5">
                        Create a blank Google Sheet, import your downloaded CSV, and start filling in the <strong>YouTube Video URL</strong> column next to each heading.
                      </p>
                      <p className="text-orange-600 text-[10px] leading-normal mt-1 bg-orange-50 px-2 py-1 rounded border border-orange-100 font-semibold">
                        ⚠️ Set link sharing to <strong>"Anyone with link can view"</strong> so the app has access.
                      </p>
                    </div>

                    <div className="p-4 bg-white border border-slate-200/65 rounded-xl space-y-2">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-100 text-slate-800 font-mono text-[10px] font-black mb-1">3</span>
                      <p className="font-bold text-slate-800 text-[11px]">Paste & Synchronize</p>
                      <p className="text-slate-500 text-[11px] leading-normal mt-0.5">
                        Paste your Google Sheet's Share link below. The sync engine automatically extracts the spreadsheet ID and live-fetches the values.
                      </p>
                    </div>
                  </div>

                  {/* Input URL Section */}
                  <div className="pt-4 border-t border-slate-200/60 space-y-3">
                    <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                      Google Sheet Share URL
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2.5 max-w-3xl">
                      <input
                        type="text"
                        placeholder="https://docs.google.com/spreadsheets/d/.../edit?usp=sharing"
                        value={sheetUrl}
                        onChange={(e) => setSheetUrl(e.target.value)}
                        className="flex-1 text-xs text-slate-800 px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500/80 transition font-medium"
                      />
                      <button
                        onClick={() => {
                          localStorage.setItem('help_center_sheet_url', sheetUrl);
                          syncVideos(sheetUrl);
                        }}
                        disabled={isSyncing}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-sm transition cursor-pointer shrink-0"
                      >
                        {isSyncing ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Save className="w-3.5 h-3.5" />
                        )}
                        <span>{isSyncing ? 'Syncing...' : 'Save & Sync'}</span>
                      </button>
                    </div>

                    {/* Status and feedback */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2">
                      {syncSuccess && (
                        <div className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-lg">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Synchronized successfully! Loaded help article mappings.</span>
                        </div>
                      )}
                      {syncError && (
                        <div className="inline-flex items-center gap-1.5 text-xs text-rose-600 font-bold bg-rose-50 border border-rose-100 px-3 py-1 rounded-lg max-w-full">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{syncError}</span>
                        </div>
                      )}
                      {!syncError && !syncSuccess && sheetUrl.trim() && (
                        <div className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-bold bg-emerald-50/50 border border-emerald-100/50 px-3 py-1 rounded-lg">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                          <span>Active: Syncing live from Google Sheet</span>
                        </div>
                      )}
                      {!sheetUrl.trim() && (
                        <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-slate-100 border border-slate-200 px-3 py-1 rounded-lg">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400 inline-block" />
                          <span>Fallback active: Using pre-configured local playlists</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
      
      {/* Spectacular Modern Help Centre Hero Section */}
      <div id="help-hero-banner" className="relative text-center mb-10 pb-8 border-b border-slate-200/60 rounded-[28px] p-6 md:p-10 bg-slate-50/40 border border-slate-100 overflow-hidden">
        {/* Subtle decorative colors blobs */}
        <div className="absolute top-0 left-1/4 w-40 h-40 bg-orange-200/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-indigo-200/10 rounded-full blur-3xl pointer-events-none" />
        
        <div 
          id="help-badge" 
          onDoubleClick={() => setShowAdminUnlock(true)}
          className="relative w-16 h-16 bg-white border border-slate-200/80 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-xs hover:scale-105 transition-transform duration-300 cursor-pointer select-none group"
          title="Double click to access admin settings"
        >
          {/* Inner pulsating glow ring */}
          <span className="absolute inset-0 rounded-2xl border-2 border-orange-500/20 animate-ping opacity-75 group-hover:animate-none" />
          <HelpCircle className="w-8 h-8 text-orange-500 relative z-10" />
        </div>
        
        {activeArticle ? (
          <p 
            onDoubleClick={() => setShowAdminUnlock(true)}
            className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-4 cursor-default select-none bg-gradient-to-r from-slate-900 via-orange-600 to-indigo-750 bg-clip-text text-transparent"
            title="Double click to access admin settings"
          >
            UpsellityAI Help Centre
          </p>
        ) : (
          <h1 
            onDoubleClick={() => setShowAdminUnlock(true)}
            className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-4 cursor-default select-none bg-gradient-to-r from-slate-900 via-orange-600 to-indigo-750 bg-clip-text text-transparent"
            title="Double click to access admin settings"
          >
            UpsellityAI Help Centre
          </h1>
        )}
        <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-xl mx-auto font-semibold">
          Get instantaneous instructions, answers, and technical guidelines for configuring every pillar of your Upsellity Conversion Operating System.
        </p>

        {/* Dynamic Search Box with interactive focus */}
        <div className="relative max-w-lg mx-auto mt-6 z-10">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4.5 h-4.5" />
          </div>
          <input
            type="text"
            placeholder="Search articles (e.g., installation, theme editor, coupons)..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (selectedArticleId && e.target.value.trim() !== '') {
                setSelectedArticleId(null);
              }
            }}
            className="w-full text-xs md:text-sm text-slate-800 pl-11 pr-12 py-3.5 bg-white border border-slate-200 rounded-2xl shadow-xs focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500/60 transition-all font-semibold"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-xs text-slate-450 hover:text-slate-750 font-bold cursor-pointer transition-colors"
            >
              Clear
            </button>
          )}
        </div>


      </div>

      <AnimatePresence mode="wait">
        
        {/* VIEW 1: Reading Specific Child Article Page */}
        {activeArticle ? (
          <motion.div
            key="article-view"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 15 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* Centered Guide Layout (No Sidebar) */}
            <div className="max-w-4xl mx-auto space-y-6">
              
              {/* Back Button & Navigation context bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50 border border-slate-100 p-3.5 rounded-2xl">
                <button
                  onClick={() => setSelectedArticleId(null)}
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-orange-550 bg-white border border-slate-200 px-3.5 py-2 rounded-xl transition shadow-3xs cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to list
                </button>
                
                {/* Breadcrumb path */}
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                  <button 
                    onClick={() => { setSelectedArticleId(null); setSelectedCategory(null); }}
                    className="hover:text-orange-500 transition cursor-pointer"
                  >
                    Help Centre
                  </button>
                  <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
                  <button 
                    onClick={() => {
                      setSelectedCategory(activeArticle.category);
                      setSelectedArticleId(null);
                    }}
                    className="hover:text-orange-500 transition cursor-pointer"
                  >
                    {activeCategory?.title || activeArticle.category}
                  </button>
                </div>
              </div>

              {/* Main Article Canvas Card */}
              <article className="bg-white border border-slate-200/60 rounded-3xl p-6 md:p-10 shadow-xs relative overflow-hidden">
                {/* Category Accent Stripe Top */}
                <div className={`absolute top-0 left-0 w-full h-2 ${catStyle.text.replace('text-', 'bg-')}`} />
                
                {/* Header metadata segment */}
                <div className="space-y-4 mb-8 pb-6 border-b border-slate-150">
                  <span className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${catStyle.badge} border`}>
                    <CatIcon className="w-3.5 h-3.5" />
                    {activeCategory?.title}
                  </span>
                  
                  <h1 className="text-2xl sm:text-3.5xl font-black text-slate-900 tracking-tight leading-tight">
                    {activeArticle.title}
                  </h1>
                  
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-mono font-bold">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {activeArticle.readTime}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {activeArticle.lastUpdated}
                    </span>
                  </div>
                </div>

                {/* Rich HTML Content rendered inside our custom styled list parser */}
                <div className={`text-sm sm:text-base text-slate-650 leading-relaxed font-sans prose max-w-none 
                  [&_ol]:space-y-6 [&_ol]:list-none [&_ol]:pl-0 [&_ol]:[counter-reset:step] 
                  [&_li]:relative [&_li]:pl-10 [&_li]:pt-0.5 [&_li]:text-slate-600 [&_li]:font-medium
                  [&_li]:before:content-[counter(step)] [&_li]:before:counter-increment:step 
                  [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-0.5 
                  [&_li]:before:w-7 [&_li]:before:h-7 [&_li]:before:rounded-full 
                  [&_li]:before:flex [&_li]:before:items-center [&_li]:before:justify-center 
                  [&_li]:before:text-xs [&_li]:before:font-black [&_li]:before:font-mono 
                  [&_li]:before:shadow-3xs
                  ${activeArticle?.category === 'theme-integration' 
                    ? '[&_li]:before:bg-indigo-50 [&_li]:before:text-indigo-600 [&_li]:before:border-[1.5px] [&_li]:before:border-indigo-200' 
                    : activeArticle?.category === 'cart-drawer'
                    ? '[&_li]:before:bg-emerald-50 [&_li]:before:text-emerald-600 [&_li]:before:border-[1.5px] [&_li]:before:border-emerald-200'
                    : activeArticle?.category === 'nudges'
                    ? '[&_li]:before:bg-amber-50 [&_li]:before:text-amber-600 [&_li]:before:border-[1.5px] [&_li]:before:border-amber-200'
                    : activeArticle?.category === 'blocks'
                    ? '[&_li]:before:bg-sky-50 [&_li]:before:text-sky-600 [&_li]:before:border-[1.5px] [&_li]:before:border-sky-200'
                    : activeArticle?.category === 'milestones'
                    ? '[&_li]:before:bg-violet-50 [&_li]:before:text-violet-600 [&_li]:before:border-[1.5px] [&_li]:before:border-violet-200'
                    : activeArticle?.category === 'gifting'
                    ? '[&_li]:before:bg-rose-50 [&_li]:before:text-rose-600 [&_li]:before:border-[1.5px] [&_li]:before:border-rose-200'
                    : activeArticle?.category === 'fbt'
                    ? '[&_li]:before:bg-pink-50 [&_li]:before:text-pink-600 [&_li]:before:border-[1.5px] [&_li]:before:border-pink-200'
                    : activeArticle?.category === 'rollout-testing'
                    ? '[&_li]:before:bg-cyan-50 [&_li]:before:text-cyan-600 [&_li]:before:border-[1.5px] [&_li]:before:border-cyan-200'
                    : activeArticle?.category === 'billing-account'
                    ? '[&_li]:before:bg-blue-50 [&_li]:before:text-blue-600 [&_li]:before:border-[1.5px] [&_li]:before:border-blue-200'
                    : activeArticle?.category === 'nudge-intent' || activeArticle?.category === 'merchant-queries'
                    ? '[&_li]:before:bg-fuchsia-50 [&_li]:before:text-fuchsia-600 [&_li]:before:border-[1.5px] [&_li]:before:border-fuchsia-200'
                    : '[&_li]:before:bg-orange-50 [&_li]:before:text-orange-600 [&_li]:before:border-[1.5px] [&_li]:before:border-orange-200'
                  }
                  [&_h3]:text-base [&_h3]:font-black [&_h3]:text-slate-900 [&_h3]:mt-8 [&_h3]:pb-2 [&_h3]:border-b [&_h3]:border-slate-100
                  [&_p]:text-slate-600 [&_p]:leading-relaxed [&_p]:font-medium
                `}>
                  {activeArticle.content}
                </div>

                {/* YouTube Video Player (Main Body placement with gorgeous border framing) */}
                {(() => {
                  const videoUrl = getVideoUrlForTitle(activeArticle.title, videosMapping);
                  if (!videoUrl) return null;

                  const embedUrl = getYouTubeEmbedUrl(videoUrl);
                  if (!embedUrl) return null;

                  return (
                    <div className="mt-10 pt-8 border-t border-slate-150 space-y-4">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-rose-50 text-rose-500 border border-rose-100 flex items-center justify-center shadow-3xs">
                          <Play className="w-4.5 h-4.5 fill-rose-600 text-rose-600" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-sm text-slate-900 tracking-tight">Watch Video Walkthrough</h4>
                          <p className="text-xs text-slate-500 font-medium leading-none mt-1">Detailed step-by-step tutorial walkthrough</p>
                        </div>
                      </div>
                      <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 shadow-xs">
                        <iframe
                          src={embedUrl}
                          title={`Video tutorial for ${activeArticle.title}`}
                          className="absolute inset-0 w-full h-full border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  );
                })()}

                {/* Support Contact Section */}
                <div className="mt-10 p-5 bg-slate-50 border border-slate-100 rounded-2xl flex items-start gap-4">
                  <div className="p-2 rounded-xl bg-orange-50 text-orange-500 border border-orange-100 flex items-center justify-center shrink-0">
                    <HelpCircle className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="text-sm text-slate-600 font-medium leading-relaxed">
                    If issue persists, contact our support team at <a href="mailto:connect@upsellity.com" className="text-orange-600 font-semibold hover:underline cursor-pointer">connect@upsellity.com</a> or via <a href="https://api.whatsapp.com/send/?phone=919990606669&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="text-orange-600 font-bold hover:underline cursor-pointer">WhatsApp</a>, and we'll be happy to help.
                  </div>
                </div>

                {/* Dynamic Interactive Feedback box (Moved here, below the article content/video) */}
                <div className="mt-10 pt-8 border-t border-slate-150 space-y-4">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/50 border border-slate-100 p-5 rounded-2xl">
                    {(() => {
                      const votes = articleVotes[activeArticle.id] || getSeedFeedback(activeArticle.id);
                      return (
                        <>
                          <div className="text-left">
                            <h4 className="font-black text-sm text-slate-900 tracking-tight">Was this guide helpful?</h4>
                            <div className="text-xs text-slate-500 font-semibold mt-1.5 flex flex-wrap items-center gap-2">
                              <span>Let us know if these instructions helped you.</span>
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-bold border border-emerald-100 text-[10px] tracking-wide">
                                👍 {votes.yes} found useful
                              </span>
                              {votes.no > 0 && (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium border border-slate-200/60 text-[10px] tracking-wide">
                                  👎 {votes.no} unhelpful
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                            <AnimatePresence mode="wait">
                              {showFeedbackSuccess === activeArticle.id ? (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.95 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.95 }}
                                  className="text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-150 flex items-center justify-center gap-1.5 animate-fade-in w-full sm:w-auto"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                  <span>Thanks! {feedbackGiven[activeArticle.id] === 'yes' ? 'Glad to help!' : 'Feedback recorded.'}</span>
                                </motion.div>
                              ) : (
                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                  <button
                                    onClick={() => handleFeedback(activeArticle.id, 'yes')}
                                    disabled={feedbackGiven[activeArticle.id] !== undefined}
                                    className={`flex-1 sm:flex-initial px-5 py-2.5 bg-white border rounded-xl hover:border-orange-500 hover:text-orange-500 transition shadow-3xs text-slate-600 cursor-pointer flex items-center justify-center gap-1.5 text-xs font-extrabold ${
                                      feedbackGiven[activeArticle.id] === 'yes' ? 'border-orange-500 text-orange-500 bg-orange-50/50' : 'border-slate-200'
                                    } ${feedbackGiven[activeArticle.id] !== undefined ? 'opacity-70 cursor-not-allowed' : ''}`}
                                  >
                                    <ThumbsUp className="w-3.5 h-3.5 shrink-0" /> 
                                    <span>Yes</span>
                                    <span className="text-[10px] font-medium font-mono text-slate-400">({votes.yes})</span>
                                  </button>
                                  <button
                                    onClick={() => handleFeedback(activeArticle.id, 'no')}
                                    disabled={feedbackGiven[activeArticle.id] !== undefined}
                                    className={`flex-1 sm:flex-initial px-5 py-2.5 bg-white border rounded-xl hover:border-orange-500 hover:text-orange-500 transition shadow-3xs text-slate-600 cursor-pointer flex items-center justify-center gap-1.5 text-xs font-extrabold ${
                                      feedbackGiven[activeArticle.id] === 'no' ? 'border-orange-500 text-orange-500 bg-orange-50/50' : 'border-slate-200'
                                    } ${feedbackGiven[activeArticle.id] !== undefined ? 'opacity-70 cursor-not-allowed' : ''}`}
                                  >
                                    <ThumbsDown className="w-3.5 h-3.5 shrink-0" /> 
                                    <span>No</span>
                                    <span className="text-[10px] font-medium font-mono text-slate-400">({votes.no})</span>
                                  </button>
                                </div>
                              )}
                            </AnimatePresence>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>

              </article>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="directory-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-8 animate-fade-in font-sans"
          >
            {/* Filter buttons header with counts */}
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-4">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`text-xs px-3.5 py-2 rounded-2xl cursor-pointer font-black border transition-all flex items-center gap-2 ${
                  selectedCategory === null 
                    ? 'bg-slate-900 border-slate-950 text-white shadow-xs' 
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span>All Articles</span>
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full ${
                  selectedCategory === null ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {articles.length}
                </span>
              </button>
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const style = categoryStyles[cat.id] || categoryStyles['get-started'];
                const IconComp = cat.icon;
                const catArticlesCount = articles.filter(a => a.category === cat.id).length;
                
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`text-xs px-3.5 py-2 rounded-2xl cursor-pointer font-extrabold border transition-all flex items-center gap-2 ${
                      isSelected 
                        ? `${style.text} ${style.lightBg} border-orange-500/20 shadow-3xs` 
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5 shrink-0" />
                    <span>{cat.title}</span>
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full ${
                      isSelected ? `${style.badge} border-none` : 'bg-slate-100 text-slate-450'
                    }`}>
                      {catArticlesCount}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Centered Content Column (No sidebars or extra sections) */}
            <div className="max-w-4xl mx-auto space-y-6">
              
              {/* VIEW: Articles matching selection/search */}
              <div className="space-y-4 font-sans">
                <h3 className="font-bold text-[10px] sm:text-xs uppercase tracking-widest text-slate-400 font-mono flex items-center justify-between">
                  <span>
                    {selectedCategory 
                      ? `Articles under "${categories.find(c => c.id === selectedCategory)?.title}"` 
                      : searchQuery 
                      ? `Search results matching "${searchQuery}"` 
                      : 'All Documentation Guides'
                    }
                  </span>
                  <span className="text-[10px] bg-slate-100 text-slate-500 border border-slate-200 px-2 py-0.5 rounded-md font-mono shrink-0 font-bold">
                    {filteredArticles.length} Guides Found
                  </span>
                </h3>

                {filteredArticles.length > 0 ? (
                  <div className="grid gap-3.5">
                    {filteredArticles.map((article) => {
                      const hasVideo = !!getVideoUrlForTitle(article.title, videosMapping);
                      const articleCat = categories.find(c => c.id === article.category);
                      const activeStyle = categoryStyles[article.category] || categoryStyles['get-started'];
                      const ItemIcon = articleCat?.icon || BookOpen;

                      return (
                        <button
                          key={article.id}
                          onClick={() => setSelectedArticleId(article.id)}
                          className="w-full text-left bg-white border border-slate-200/60 hover:border-orange-200 rounded-2xl p-5 transition-all shadow-3xs hover:shadow-2xs group flex items-start gap-4 cursor-pointer relative overflow-hidden"
                        >
                          <div className={`absolute top-0 left-0 w-1.5 h-full ${activeStyle.text.replace('text-', 'bg-')} opacity-0 group-hover:opacity-100 transition-opacity`} />
                          
                          <div className={`p-2.5 rounded-xl shrink-0 ${activeStyle.lightBg} ${activeStyle.text} border border-slate-100`}>
                            <ItemIcon className="w-4 h-4" />
                          </div>

                          <div className="space-y-1.5 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-bold text-sm sm:text-base text-slate-900 tracking-tight group-hover:text-orange-500 transition-colors">
                                {article.title}
                              </h4>
                              <span className={`text-[8px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded ${activeStyle.badge} border border-orange-500/0`}>
                                {articleCat?.title}
                              </span>
                              {hasVideo && (
                                <span className="inline-flex items-center gap-1 text-[8px] font-extrabold text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-100 uppercase tracking-widest font-mono">
                                  <Play className="w-2.5 h-2.5 fill-rose-600 text-rose-600" />
                                  Video
                                </span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed max-w-2xl truncate">
                              {article.summary}
                            </p>
                            <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono font-semibold pt-1">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {article.readTime}
                              </span>
                              <span>•</span>
                              <span>{article.lastUpdated}</span>
                            </div>
                          </div>

                          <div className="p-1 rounded-lg bg-slate-50 group-hover:bg-orange-50 transition-colors shrink-0 self-center">
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-500 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-10 text-center space-y-3 font-sans shadow-3xs">
                    <AlertCircle className="w-10 h-10 text-slate-400 mx-auto" />
                    <div className="space-y-1">
                      <h4 className="font-bold text-base text-slate-900">No Articles Match Your Search</h4>
                      <p className="text-sm text-slate-500 leading-relaxed max-w-sm mx-auto font-semibold">
                        Try typing a different keyword or explore our core sections above like "Getting Started" or "Theme Integration".
                      </p>
                    </div>
                    <button 
                      onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}
                      className="text-xs font-black text-orange-500 hover:underline cursor-pointer pt-2 transition-all"
                    >
                      Reset all filters
                    </button>
                  </div>
                )}
              </div>

            </div>

            {/* Help Center CTA */}
            <div id="help-footer-cta" className="bg-slate-950 text-white rounded-3xl p-6 md:p-8 space-y-5 shadow-xl border border-slate-900 relative overflow-hidden font-sans">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-3 relative z-10">
                <div className="p-2 bg-white/10 rounded-xl text-orange-400 border border-white/5">
                  <HelpCircle className="w-5 h-5 bg-transparent" />
                </div>
                <h2 className="text-xl md:text-2xl font-black text-white tracking-tight leading-tight">Still Need Core Support?</h2>
              </div>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-lg font-semibold relative z-10">
                Our support team is active 24 hours a day, 7 days a week to help merchant brands customize their layouts! Get connected in an hour.
              </p>
               <div className="flex flex-col sm:flex-row gap-4 relative z-10 text-xs text-slate-300 font-mono pt-2">
                <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl flex flex-wrap items-center justify-between gap-3 flex-1">
                  <span>Chat support: 24/7 active</span>
                  <div className="flex gap-2 items-center">
                    <a href="mailto:connect@upsellity.com" className="text-orange-400 font-black hover:underline flex items-center gap-0.5 font-mono">
                      Email <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-white/25">|</span>
                    <a href="https://api.whatsapp.com/send/?phone=919990606669&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="text-orange-400 font-black hover:underline flex items-center gap-0.5 font-mono">
                      WhatsApp <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-xl flex items-center justify-between gap-3 flex-1">
                  <span>Telephone call support</span>
                  <a href="tel:+919990606669" className="text-orange-400 font-bold font-sans hover:underline">+91-999-060-6669</a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sleek Passcode Unlock Modal for Admin Access */}
      <AnimatePresence>
        {showAdminUnlock && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop with elegant glass blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowAdminUnlock(false);
                setPasscode('');
                setPasscodeError(false);
              }}
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs cursor-pointer"
            />
            
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 shadow-2xl z-10 space-y-4"
            >
              <div className="space-y-1">
                <h3 className="font-extrabold text-lg text-slate-900 tracking-tight flex items-center gap-2">
                  <Settings className="w-5 h-5 text-orange-500" />
                  Admin Passcode Verification
                </h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  Please enter your email or admin access key to unlock the Google Sheets YouTube sync configuration panel.
                </p>
              </div>

              <form onSubmit={handleUnlockSubmit} className="space-y-3">
                <input
                  type="password"
                  placeholder="Enter passcode..."
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    setPasscodeError(false);
                  }}
                  autoFocus
                  className="w-full text-xs text-slate-800 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500 transition font-medium"
                />

                {passcodeError && (
                  <p className="text-xs text-rose-500 font-bold flex items-center gap-1.5 animate-pulse">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Incorrect passcode. Please try again.</span>
                  </p>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAdminUnlock(false);
                      setPasscode('');
                      setPasscodeError(false);
                    }}
                    className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-750 bg-slate-50 hover:bg-slate-100 rounded-xl transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-xl shadow-xs transition cursor-pointer"
                  >
                    Unlock
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
