/**
 * HELP CENTRE VIDEO CONFIGURATION TABLE
 * 
 * Below is the fallback mapping table containing every help center article's heading (title)
 * and its corresponding YouTube video URL.
 */

export const helpArticleVideosFallback: { [articleTitle: string]: string } = {
  // --- Getting Started ---
  'How to Install & Auto-Enable Upsellity AI': 'https://www.youtube.com/watch?v=Wz6O2kcmZPY',
  'How Upsellity Grows Your Store’s Revenue': '',
  'Choosing the Right Upsell Strategy': '',
  'How Does the Upsellity AI Free Trial Work?': '',
  'Enable Automatic Discounts in Upsellity': 'https://www.youtube.com/watch?v=ONwutvjT4gk',
  'How to Edit Your Upsellity AI Configured Features': '',

  // --- Theme Integration ---
  'Connecting Theme Editor & Cart Drawer Bridge': 'https://www.youtube.com/watch?v=u_6Z_KMfhtA',
  'How to Change Cart Type to Page': 'https://www.youtube.com/watch?v=EphTry45v8M',
  'Connecting Checkout Providers (Razorpay Magic, GoKwik, etc.)': '',
  'Troubleshooting: Cart Drawer Not Showing': '',
  'How to Add Blocks on Your Storefront': 'https://www.youtube.com/watch?v=rLbdV8bXhGk',

  // --- Cart Drawer ---
  'Configuring Your AI Recommend Engines': '',
  'How to Configure Cart Features': '',
  'Configuring Cart Promotional Banners': 'https://www.youtube.com/watch?v=QyoMuA11dhU',
  'Setting Up Cart Milestones & Rewards': 'https://www.youtube.com/watch?v=pcUS1MGOGdM',
  'Configuring Cart Free Gifts': 'https://www.youtube.com/watch?v=UP9xrPBscFM',
  'Configuring Cart Product Recommendations': 'https://www.youtube.com/watch?v=IbuoTBoIJsc',
  'Highlighting Customer Cart Savings': 'https://www.youtube.com/watch?v=kjxl3yCM15o',
  'Enabling Cart Coupon Code Fields': 'https://www.youtube.com/watch?v=MtzkC8WeHgM',
  'Adding Free Shipping Progress Bars': 'https://www.youtube.com/watch?v=FULbQAcB6Lo',
  'Setting Up Cart Totals Summary': 'https://www.youtube.com/watch?v=HItYKW_tSLU',
  'How to Enable & Disable Cart Features': 'https://www.youtube.com/watch?v=ZmOipa0J7BI',
  'How to Rearrange Features Inside the Upsellity Cart Drawer': '',

  // --- Storefront Blocks ---
  'Configuring Promotional Banner Blocks': 'https://www.youtube.com/watch?v=raU-ODJ3xww',
  'Configuring Milestone Blocks': 'https://www.youtube.com/watch?v=0ypeWar2-SU',
  'Configuring Gifting Blocks': 'https://www.youtube.com/watch?v=Z8hess8Jkw0',
  'Configuring Frequently Bought Together (FBT) Blocks': '',
  'Configuring Nudge Upsell Blocks': 'https://www.youtube.com/watch?v=6U2A3Wt9TDg',
  'How to Configure the Nudge Upsell Block in Upsellity AI': 'https://www.youtube.com/watch?v=6U2A3Wt9TDg',
  'Configuring Nudge Cross-sell Blocks': 'https://www.youtube.com/watch?v=A67mBkJlpaA',
  'How to Configure the Nudge Cross-sell Block in Upsellity AI': 'https://www.youtube.com/watch?v=A67mBkJlpaA',
  'Enabling or Disabling Store Blocks': 'https://www.youtube.com/watch?v=PIOgRtwugDU',

  // --- Billing & Account ---
  'How Does Upsellity Pricing Work?': '',
  'How Do I Uninstall the Upsellity App?': 'https://www.youtube.com/watch?v=zR2IlqeuZEA',
  'What Happens to My Store After Uninstalling?': '',
  'How Can I Contact Upsellity Support?': '',

  // --- Rollouts & A/B Testing ---
  'What Are Versions & Rollout Features in Upsellity AI?': 'https://www.youtube.com/watch?v=HuK0wdPuZ0o',
  'Can I Show Different Carts to Different Customer Segments?': '',
  'How Does A/B Testing Work in Upsellity?': '',
  'What is Controlled Rollout and Why Should I Use It?': 'https://www.youtube.com/watch?v=hqBH9zw8rRk',
  'How Do I Show Different Offers based on Customer Location (e.g. Delhi)?': '',
  'How to Create a New Version of an Upsellity Feature': '',
  'How to Roll Out Different Versions to Your Customers': '',

  // --- Merchant Queries ---
  'ROI, Lift, & Conversion Rate Performance FAQs': '',
  'Conversion Mechanisms, Segments, & Verticals FAQs': '',
  'Competitive Advantages & Stack Consolidation FAQs': '',
  'Store Performance, Latency, & Case Studies FAQs': '',

  // --- Nudge Intent & FBT Updates ---
  'How Do I Configure the Nudge Intent?': '',
  'How to Configure Manual Recommendations with OR Rule in Nudge Intent': '',
  'How to Configure Manual Recommendations with AND Rule in Nudge Intent': '',
  'How to Configure Session-Based Recommendations with AND Rule in Nudge Intent': '',
  'How to Configure Session-Based Recommendations with OR Rule in Nudge Intent': '',
  'How to Configure the Frequently Bought Together (FBT) Block with Manual Rules': '',
  'How to Configure the Frequently Bought Together (FBT) Block with AI Recommendations': '',
  'How to Configure the Frequently Bought Together (FBT) Block with Hybrid Recommendations': '',
};

// Default fallback to export
export const helpArticleVideos = { ...helpArticleVideosFallback };

/**
 * Parses Google Sheets Share URLs to extract the Spreadsheet ID.
 * Supports:
 * - https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit...
 * - https://docs.google.com/spreadsheets/d/SPREADSHEET_ID
 */
export function extractSpreadsheetId(url: string): string | null {
  if (!url) return null;
  const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return match ? match[1] : null;
}

/**
 * Basic, robust CSV parser that correctly handles field-enclosing double quotes and commas within quotes.
 */
export function parseCSV(csvText: string): Array<string[]> {
  const result: Array<string[]> = [];
  const lines = csvText.split(/\r?\n/);
  
  for (const line of lines) {
    if (!line.trim()) continue;
    
    const row: string[] = [];
    let inQuotes = false;
    let currentValue = '';
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        row.push(currentValue.trim().replace(/^"|"$/g, ''));
        currentValue = '';
      } else {
        currentValue += char;
      }
    }
    row.push(currentValue.trim().replace(/^"|"$/g, ''));
    result.push(row);
  }
  return result;
}

/**
 * Dynamic fetcher that pulls public CSV data from a Google Sheet and builds the article mapping.
 * Expected columns:
 * - Column A (Index 0): Article Heading / Title
 * - Column B (Index 1): YouTube URL
 */
export async function fetchVideosFromSheet(sheetUrl: string): Promise<{ [title: string]: string }> {
  const spreadsheetId = extractSpreadsheetId(sheetUrl);
  if (!spreadsheetId) {
    throw new Error('Invalid Google Sheet URL format. Please make sure it contains "/spreadsheets/d/[ID]".');
  }

  let csvText = '';
  try {
    // Try direct fetch first (Google Sheets export supports CORS on public spreadsheets)
    const directUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv`;
    const response = await fetch(directUrl);
    if (response.ok) {
      csvText = await response.text();
    } else {
      throw new Error(`Direct fetch returned status: ${response.status}`);
    }
  } catch (directErr) {
    console.warn('[Help Center Sheet Sync] Direct CORS fetch failed or was blocked. Falling back to server-side proxy...', directErr);
    
    // Fallback to server-side proxy
    const response = await fetch(`/api/sync-sheet?url=${encodeURIComponent(sheetUrl)}`);
    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || 'Could not access Google Sheet. Please confirm "Anyone with link can view" sharing is enabled.');
    }

    const data = await response.json();
    csvText = data.csv || '';
  }

  const rows = parseCSV(csvText);
  
  const mapping: { [title: string]: string } = {};
  
  // Skip header row if it is present (e.g., Row 1 containing "Article Title" or "Heading")
  const startIndex = rows.length > 0 && 
    (rows[0][0]?.toLowerCase().includes('title') || rows[0][0]?.toLowerCase().includes('heading')) ? 1 : 0;

  for (let i = startIndex; i < rows.length; i++) {
    const row = rows[i];
    if (row.length >= 1) {
      const title = row[0]?.trim();
      if (title) {
        // Find the first column from index 1 onwards that looks like a YouTube/video URL or general HTTP link
        let videoUrl = '';
        for (let colIdx = 1; colIdx < row.length; colIdx++) {
          const cellValue = row[colIdx]?.trim();
          if (cellValue && (
            cellValue.toLowerCase().includes('youtu.be') || 
            cellValue.toLowerCase().includes('youtube.com') || 
            cellValue.toLowerCase().startsWith('http://') || 
            cellValue.toLowerCase().startsWith('https://')
          )) {
            videoUrl = cellValue;
            break;
          }
        }
        // Fallback to the second column if no URL-like column was explicitly matched but a value exists
        if (!videoUrl && row.length >= 2) {
          videoUrl = row[1]?.trim() || '';
        }
        mapping[title] = videoUrl;
      }
    }
  }

  return mapping;
}

/**
 * Utility helper that parses various forms of YouTube URLs to obtain the correct embed source.
 * Supports:
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID
 * - https://www.youtube.com/embed/VIDEO_ID
 * - Just the raw 11-character VIDEO_ID
 */
export function getYouTubeEmbedUrl(url: string | undefined | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  let videoId = '';

  // Match standard watch URL formats
  const watchRegExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = trimmed.match(watchRegExp);

  if (match && match[2] && match[2].length === 11) {
    videoId = match[2];
  } else if (trimmed.length === 11) {
    videoId = trimmed;
  }

  if (videoId) {
    return `https://www.youtube.com/embed/${videoId}`;
  }

  return null;
}

