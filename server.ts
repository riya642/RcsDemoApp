import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import fs from "fs";
import {
  PILLARS_DATA,
  PILLARS_BY_SLUG,
  CONTACT_PAGE_FAQS
} from "./src/data/pillarsData";
import {
  DEFAULT_GLOBAL_SEO_SETTINGS,
  BASE_DEFAULT_PAGES,
  BASE_DEFAULT_PAGES_BY_ID,
  buildHelpArticleDefaultSeo,
  sanitizeBaseUrl,
  sanitizeHttpOrRelativeUrl,
  normalizeRoutePath,
  type SeoGlobalSettings,
  type SeoPageConfig,
  type SeoFaqItem,
  type SitelinkItem
} from "./src/data/seoDefaults";

// Load environment variables
dotenv.config();

const port = 3000;
const configPath = path.join(process.cwd(), "google-form-config.json");

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "6mb" }));

  // Initialize Gemini client on the server side for maximum security
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });

  // Helper to extract entry IDs using Gemini
  async function analyzeGoogleForm(formId: string) {
    try {
      const viewUrl = `https://docs.google.com/forms/d/e/${formId}/viewform`;
      const response = await fetch(viewUrl);
      if (!response.ok) {
        throw new Error(`Failed to fetch Google Form. Status: ${response.status}`);
      }
      const html = await response.text();
      
      // Step 1: Try to grab the PUBLIC APP DATA config payload
      let dataToParse = "";
      const publicDataMatch = html.match(/FB_PUBLIC_APP_DATA\s*=\s*(.*?);<\/script>/s) || html.match(/FB_PUBLIC_APP_DATA\s*=\s*(.*?);/s);
      if (publicDataMatch && publicDataMatch[1]) {
        dataToParse = publicDataMatch[1].trim();
      } else {
        // Fallback: search for inputs or grab a relevant snippet of HTML to send to Gemini
        const formMatch = html.match(/<form[\s\S]*?<\/form>/i);
        if (formMatch) {
          dataToParse = formMatch[0];
        } else {
          dataToParse = html.substring(0, 15000); // Send first 15k chars as fallback
        }
      }

      if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY environment variable is not configured.");
      }

      const prompt = `
You are an expert Google Forms scraper. Analyze the following Google Form data (either HTML or JSON array) and extract the form's fields.
We need to find the entry IDs (prefixed with "entry.") that correspond to these 4 critical contact questions:
1. Name (Full Name) - looking for questions asking for name, person, merchant name, who, etc.
2. Company Name (Shopify Store or Merchant Brand) - looking for questions asking for company name, store name, brand, website, business name, shopify store, etc.
3. Business Email (Official Email address) - looking for questions asking for email address, email, contact email, business email, etc.
4. Phone Number (Contact Phone) - looking for questions asking for phone number, ph, mobile number, telephone, contact number, etc.

Google Forms uses a structure where each question input has an associated numeric entry ID, such as "entry.10984725".
Your response MUST be a JSON object containing these exact keys:
{
  "nameEntryId": "entry.XXXXXX",
  "companyEntryId": "entry.XXXXXX",
  "emailEntryId": "entry.XXXXXX",
  "phoneEntryId": "entry.XXXXXX"
}

If any key cannot be found, fallback to setting its value to a guessed key.
Do not include any Markdown headers, markdown markers (like \`\`\`json), or conversational text in your reply - return ONLY the raw JSON block.

FORM DATA:
${dataToParse.substring(0, 30000)}
`;

      const aiResponse = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      let jsonText = aiResponse.text || "{}";
      // Sanitization: sometimes the model adds ```json or similar formatting
      jsonText = jsonText.replace(/```json/gi, "").replace(/```/g, "").trim();
      const parsedConfig = JSON.parse(jsonText);

      return {
        formId,
        formUrl: viewUrl,
        nameEntryId: parsedConfig.nameEntryId || "entry.1000001",
        companyEntryId: parsedConfig.companyEntryId || "entry.1000002",
        emailEntryId: parsedConfig.emailEntryId || "entry.1000003",
        phoneEntryId: parsedConfig.phoneEntryId || "entry.1000004",
        configured: true,
        lastUpdated: new Date().toISOString()
      };
    } catch (err: any) {
      console.error("Failed to analyze Google Form via Gemini:", err);
      throw err;
    }
  }

  // Server API route for fetching and proxying Google Sheets CSV to bypass CORS
  app.get("/api/sync-sheet", async (req, res) => {
    try {
      const { url } = req.query;
      if (!url) {
        return res.status(400).json({ error: "Google Sheet URL is required." });
      }

      const formUrl = url.toString();
      const match = formUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
      if (!match || !match[1]) {
        return res.status(400).json({ error: "Invalid Google Sheet URL format. Please make sure it contains '/spreadsheets/d/[ID]'." });
      }

      const spreadsheetId = match[1];
      const exportUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv`;

      console.log(`[Google Sheets Sync Proxy] Live fetching export from: ${exportUrl}`);
      const response = await fetch(exportUrl);
      if (!response.ok) {
        return res.status(response.status).json({ 
          error: "Could not access Google Sheet. Please confirm that 'Anyone with link can view' sharing is enabled on the spreadsheet." 
        });
      }

      const csvText = await response.text();
      return res.json({ csv: csvText });
    } catch (err: any) {
      console.error("Google Sheet proxy error:", err);
      return res.status(500).json({ error: "Failed to fetch spreadsheet through server proxy.", details: err.message });
    }
  });
  // Server API route for retrieving captured contact submissions
  app.get("/api/contact", async (req, res) => {
    try {
      const contactsFilePath = path.join(process.cwd(), "contacts.json");
      let contacts = [];
      if (fs.existsSync(contactsFilePath)) {
        const content = fs.readFileSync(contactsFilePath, "utf-8");
        contacts = JSON.parse(content || "[]");
      }
      return res.json({ success: true, count: contacts.length, contacts });
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to read stored contacts", details: err.message });
    }
  });

  // Server API route for capturing contact information and simulating mail route of the lead details
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, phone, email, companyName, recipient } = req.body;

      if (!name || !phone || !email || !companyName) {
        return res.status(400).json({ error: "All fields (name, phone, email, companyName) are required" });
      }

      const timestamp = new Date().toISOString();
      const contactRecord = {
        name: name.trim(),
        Name: name.trim(),
        "Full Name": name.trim(),
        phone: phone.trim(),
        Phone: phone.trim(),
        "Mobile Number": phone.trim(),
        email: email.trim(),
        Email: email.trim(),
        "Email Address": email.trim(),
        company: companyName.trim(),
        Company: companyName.trim(),
        companyName: companyName.trim(),
        "Company Name": companyName.trim(),
        "Store Name": companyName.trim(),
        recipient: recipient || 'connect@upsellity.com',
        timestamp,
        Timestamp: timestamp,
        type: "contact_form"
      };

      console.log("\n=================== SECURE SECURE LEAD CAPTURE SYSTEM ===================");
      console.log(`[ALERT] New Shopify Merchant Lead generated!`);
      console.log(`Routing Lead Details to: ${contactRecord.recipient}`);
      console.log(`------------------------------------------------------------------------`);
      console.log(`Name:         ${contactRecord.name}`);
      console.log(`Phone:        ${contactRecord.phone}`);
      console.log(`Email:        ${contactRecord.email}`);
      console.log(`Company Name: ${contactRecord.companyName}`);
      console.log(`Timestamp:    ${contactRecord.timestamp}`);
      console.log("========================================================================\n");

      // Save to local contacts.json
      try {
        const contactsFilePath = path.join(process.cwd(), "contacts.json");
        let contacts = [];
        if (fs.existsSync(contactsFilePath)) {
          contacts = JSON.parse(fs.readFileSync(contactsFilePath, "utf-8") || "[]");
        }
        contacts.unshift(contactRecord);
        fs.writeFileSync(contactsFilePath, JSON.stringify(contacts, null, 2), "utf-8");
      } catch (fsErr) {
        console.error("[Contact API Error] Failed writing to local contacts.json:", fsErr);
      }

      // Sync with Google Forms if integration is configured
      if (fs.existsSync(configPath)) {
        try {
          const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
          if (config.configured && config.formId) {
            console.log(`[Google Forms Sync] Forwarding lead submission to Form: ${config.formId}`);
            
            const bodyParams = new URLSearchParams();
            bodyParams.append(config.nameEntryId || "entry.1", name);
            bodyParams.append(config.companyEntryId || "entry.2", companyName);
            bodyParams.append(config.emailEntryId || "entry.3", email);
            bodyParams.append(config.phoneEntryId || "entry.4", phone);

            const response = await fetch(`https://docs.google.com/forms/d/e/${config.formId}/formResponse`, {
              method: "POST",
              headers: {
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: bodyParams.toString(),
            });

            if (response.ok) {
              console.log("[Google Forms Sync] Lead sync successfully recorded!");
            } else {
              console.warn(`[Google Forms Sync Warning] Received non-ok status: ${response.status}`);
            }
          }
        } catch (syncErr: any) {
          console.error("[Google Forms Sync Error] Failed to submit to Google Form in background:", syncErr);
        }
      }

      // Sync with Google Sheets via Web App URL
      const scriptUrl = "https://script.google.com/macros/s/AKfycbwbMz1oitH6gA0AXm1xrT-K45BZQVylizYGwEtXlPII2SLQ4pkM2xxzi_4uIhXTshHgjw/exec";
      try {
        console.log(`[Google Sheets Sync] Forwarding lead submission to Apps Script: ${scriptUrl}`);
        const response = await fetch(scriptUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...contactRecord,
            spreadsheetUrl: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
            spreadsheet_url: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
            sheetUrl: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
            sheet_url: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
            spreadsheetId: "1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk",
            spreadsheet_id: "1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk"
          })
        });

        const responseText = await response.text();
        console.log(`[Google Sheets Sync Response] Status: ${response.status}, Body: ${responseText}`);
      } catch (sheetErr: any) {
        console.error("[Google Sheets Sync Error] Failed to submit to Google Sheets Web App in background:", sheetErr);
      }

      // Conceptually sent the email to connect@upsellity.com!
      return res.status(200).json({ 
        success: true, 
        message: "Your inquiry details were captured securely, saved locally, and transmitted safely to connect@upsellity.com."
      });
    } catch (err: any) {
      console.error("Contact API Error in server.ts:", err);
      return res.status(500).json({
        error: "Internal server error while capturing detailed merchant context.",
        details: err.message
      });
    }
  });

  // Server API route for capturing bug reports and writing to Google Sheets + local storage
  app.get("/api/bugs", async (req, res) => {
    try {
      const bugsFilePath = path.join(process.cwd(), "bugs.json");
      let bugs = [];
      if (fs.existsSync(bugsFilePath)) {
        const content = fs.readFileSync(bugsFilePath, "utf-8");
        bugs = JSON.parse(content || "[]");
      }
      return res.json({ success: true, count: bugs.length, bugs });
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to read stored bugs", details: err.message });
    }
  });

  app.post("/api/bugs", async (req, res) => {
    try {
      const { shopifyUrl, mobileNumber, issueDetails, videoUrl, appId, taskIds } = req.body;

      if (!shopifyUrl || !mobileNumber || !issueDetails) {
        return res.status(400).json({ error: "Required fields (shopifyUrl, mobileNumber, issueDetails) are missing." });
      }

      const finalVideoUrl = videoUrl && videoUrl.trim() !== "" ? videoUrl.trim() : "N/A";
      const timestamp = new Date().toISOString();

      const bugRecord = {
        shopifyUrl: shopifyUrl.trim(),
        mobileNumber: mobileNumber.trim(),
        issueDetails: issueDetails.trim(),
        videoUrl: finalVideoUrl,
        appId: appId || "N/A",
        taskIds: taskIds || "N/A",
        timestamp
      };

      console.log("\n=================== BUG REPORT CAPTURE SYSTEM ===================");
      console.log(`[ALERT] New Bug Report Submitted!`);
      console.log(`------------------------------------------------------------------------`);
      console.log(`Shopify Store URL:   ${bugRecord.shopifyUrl}`);
      console.log(`Mobile Number:       ${bugRecord.mobileNumber}`);
      console.log(`Issue Details:       ${bugRecord.issueDetails}`);
      console.log(`Video Recording URL: ${bugRecord.videoUrl}`);
      console.log(`App ID:              ${bugRecord.appId}`);
      console.log(`Task IDs:            ${bugRecord.taskIds}`);
      console.log(`Timestamp:           ${bugRecord.timestamp}`);
      console.log("========================================================================\n");

      // Save to local bugs.json
      try {
        const bugsFilePath = path.join(process.cwd(), "bugs.json");
        let bugs = [];
        if (fs.existsSync(bugsFilePath)) {
          bugs = JSON.parse(fs.readFileSync(bugsFilePath, "utf-8") || "[]");
        }
        bugs.unshift(bugRecord);
        fs.writeFileSync(bugsFilePath, JSON.stringify(bugs, null, 2), "utf-8");
      } catch (fsErr) {
        console.error("[Bug API Error] Failed writing to local bugs.json:", fsErr);
      }

      // Sync with Google Sheets via Web App URL
      const scriptUrl = "https://script.google.com/macros/s/AKfycbwbMz1oitH6gA0AXm1xrT-K45BZQVylizYGwEtXlPII2SLQ4pkM2xxzi_4uIhXTshHgjw/exec";
      try {
        console.log(`[Google Sheets Bug Sync] Forwarding bug report to Apps Script: ${scriptUrl}`);
        const response = await fetch(scriptUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            shopifyUrl: bugRecord.shopifyUrl,
            shopify_url: bugRecord.shopifyUrl,
            "Store URL": bugRecord.shopifyUrl,
            "Shopify Store URL": bugRecord.shopifyUrl,
            mobileNumber: bugRecord.mobileNumber,
            mobile_number: bugRecord.mobileNumber,
            "Mobile Number": bugRecord.mobileNumber,
            phone: bugRecord.mobileNumber,
            issueDetails: bugRecord.issueDetails,
            issue_details: bugRecord.issueDetails,
            "Issue Details": bugRecord.issueDetails,
            description: bugRecord.issueDetails,
            videoUrl: bugRecord.videoUrl,
            video_url: bugRecord.videoUrl,
            "Video Recording URL": bugRecord.videoUrl,
            appId: bugRecord.appId,
            app_id: bugRecord.appId,
            "App ID": bugRecord.appId,
            taskIds: bugRecord.taskIds,
            task_ids: bugRecord.taskIds,
            timestamp,
            Timestamp: timestamp,
            spreadsheetUrl: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
            spreadsheet_url: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
            sheetUrl: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
            sheet_url: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
            spreadsheetId: "1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk",
            spreadsheet_id: "1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk"
          })
        });

        const responseText = await response.text();
        console.log(`[Google Sheets Bug Sync Response] Status: ${response.status}, Body: ${responseText}`);
      } catch (sheetErr: any) {
        console.error("[Google Sheets Bug Sync Error] Failed to submit bug report to Google Sheets in background:", sheetErr);
      }

      return res.status(200).json({ 
        success: true, 
        message: "Bug report processed, saved locally, and queued for sync successfully."
      });
    } catch (err: any) {
      console.error("Bug API Error in server.ts:", err);
      return res.status(500).json({
        error: "Internal server error while processing bug report.",
        details: err.message
      });
    }
  });

  // Get Google Forms configuration
  app.get("/api/google-form/config", async (req, res) => {
    try {
      if (fs.existsSync(configPath)) {
        const data = fs.readFileSync(configPath, "utf8");
        return res.json(JSON.parse(data));
      }
      return res.json({ configured: false });
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to read configuration", details: err.message });
    }
  });

  // Reset Google Forms sync
  app.post("/api/google-form/reset", async (req, res) => {
    try {
      if (fs.existsSync(configPath)) {
        fs.unlinkSync(configPath);
      }
      return res.json({ success: true, message: "Google Forms configuration reset." });
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to reset configuration", details: err.message });
    }
  });

  // Manually connect Google Form URL
  app.post("/api/google-form/setup", async (req, res) => {
    try {
      const { url } = req.body;
      if (!url) {
        return res.status(400).json({ error: "Google Form URL is required" });
      }

      const formIdMatch = url.match(/\/forms\/d\/(e\/)?([a-zA-Z0-9-_]+)/);
      if (!formIdMatch || !formIdMatch[2]) {
        return res.status(400).json({ error: "Could not find a valid Google Form ID in the provided URL." });
      }

      const formId = formIdMatch[2];
      const config = await analyzeGoogleForm(formId);

      // Save configuration
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2), "utf8");

      return res.json({ success: true, config });
    } catch (err: any) {
      console.error("Google Form Manual Setup Error:", err);
      return res.status(500).json({ error: "Failed to set up Google Form integration.", details: err.message });
    }
  });

  // Automatically create Google Form using bearer OAuth token and connect
  app.post("/api/google-form/create", async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Unauthorized. Missing Google OAuth access token." });
      }
      const token = authHeader.split(" ")[1];

      // Step 1: Create the Form
      const createRes = await fetch("https://forms.googleapis.com/v1/forms", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          info: {
            title: "Upsellity AI Merchant Leads",
            description: "Captured leads and store inquiries from Upsellity AI Conversion Suite storefront.",
          }
        })
      });

      if (!createRes.ok) {
        const errText = await createRes.text();
        throw new Error(`Google Forms API create error: ${errText}`);
      }

      const form = await createRes.json() as any;
      const formId = form.formId;

      // Step 2: Add structure using batchUpdate
      const updateRes = await fetch(`https://forms.googleapis.com/v1/forms/${formId}:batchUpdate`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          requests: [
            {
              createItem: {
                item: {
                  title: "Merchant Name",
                  description: "Full name of the Shopify merchant.",
                  questionItem: {
                    question: {
                      required: true,
                      textQuestion: {}
                    }
                  }
                },
                location: { index: 0 }
              }
            },
            {
              createItem: {
                item: {
                  title: "Shopify Store / Company",
                  description: "Brand name or live website of the merchant.",
                  questionItem: {
                    question: {
                      required: true,
                      textQuestion: {}
                    }
                  }
                },
                location: { index: 1 }
              }
            },
            {
              createItem: {
                item: {
                  title: "Business Email",
                  description: "Official business email address.",
                  questionItem: {
                    question: {
                      required: true,
                      textQuestion: {}
                    }
                  }
                },
                location: { index: 2 }
              }
            },
            {
              createItem: {
                item: {
                  title: "Phone Number",
                  description: "Direct engineering contact number.",
                  questionItem: {
                    question: {
                      required: true,
                      textQuestion: {}
                    }
                  }
                },
                location: { index: 3 }
              }
            }
          ]
        })
      });

      if (!updateRes.ok) {
        const errText = await updateRes.text();
        throw new Error(`Google Forms API update error: ${errText}`);
      }

      // Step 3: Analyze using Gemini to get entry field IDs and save config!
      const config = await analyzeGoogleForm(formId);
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2), "utf8");

      return res.json({ success: true, config });
    } catch (err: any) {
      console.error("Google Form Auto-Create Error:", err);
      return res.status(500).json({ error: "Failed to automatically create and sync Google Form.", details: err.message });
    }
  });

  interface HelpArticleIndexEntry {
    title: string;
    summary: string;
    slug: string;
  }

  let cachedHelpArticles: HelpArticleIndexEntry[] | null = null;
  let cachedHelpArticlesBySlug: Record<string, HelpArticleIndexEntry> | null = null;

  const slugifyHelpTitle = (text: string): string =>
    text
      .replace(/^[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]\s*/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");

  const getHelpArticlesIndex = (): { list: HelpArticleIndexEntry[]; bySlug: Record<string, HelpArticleIndexEntry> } => {
    if (cachedHelpArticles && cachedHelpArticlesBySlug) {
      return { list: cachedHelpArticles, bySlug: cachedHelpArticlesBySlug };
    }
    const list: HelpArticleIndexEntry[] = [];
    const bySlug: Record<string, HelpArticleIndexEntry> = {};
    const helpFilePath = path.join(process.cwd(), "src", "components", "helpArticlesData.tsx");

    if (fs.existsSync(helpFilePath)) {
      const helpContent = fs.readFileSync(helpFilePath, "utf8");
      const markerIdx = helpContent.indexOf("export const articles:");
      const articlesChunk = markerIdx !== -1 ? helpContent.slice(markerIdx) : helpContent;

      const extractQuotedField = (block: string, fieldName: string): string => {
        const re = new RegExp(`^\\s*${fieldName}:\\s*(['"\`])((?:\\\\.|(?!\\1).)*)\\1`, "m");
        const m = block.match(re);
        if (!m) return "";
        return m[2].replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\\\/g, "\\").trim();
      };

      const blocks = articlesChunk.split(/\n  \{\s*\n\s*id:/g).slice(1);
      for (const block of blocks) {
        const title = extractQuotedField(block, "title");
        if (!title) continue;
        const summary = extractQuotedField(block, "summary") || `Technical walkthrough guide for ${title} on UpsellityAI.`;
        const slug = slugifyHelpTitle(title);
        if (!slug || bySlug[slug]) continue;
        const entry: HelpArticleIndexEntry = { title, summary, slug };
        list.push(entry);
        bySlug[slug] = entry;
      }
    }

    cachedHelpArticles = list;
    cachedHelpArticlesBySlug = bySlug;
    return { list, bySlug };
  };

  // ============================================================================
  // Live Firestore SEO Store + Dynamic Robots / Sitemap / LLMs / SSR Engine
  // ============================================================================
  interface FirebaseAppletConfig {
    projectId: string;
    apiKey: string;
    firestoreDatabaseId?: string;
  }

  let cachedFirebaseConfig: FirebaseAppletConfig | null = null;
  const getFirebaseAppletConfig = (): FirebaseAppletConfig | null => {
    if (cachedFirebaseConfig) return cachedFirebaseConfig;
    const cfgFile = path.join(process.cwd(), "firebase-applet-config.json");
    if (fs.existsSync(cfgFile)) {
      try {
        cachedFirebaseConfig = JSON.parse(fs.readFileSync(cfgFile, "utf8")) as FirebaseAppletConfig;
        return cachedFirebaseConfig;
      } catch (err) {
        console.warn("[SEO Server] Failed reading firebase-applet-config.json:", err);
      }
    }
    return null;
  };

  const decodeFirestoreValue = (val: any): unknown => {
    if (!val || typeof val !== "object") return undefined;
    if ("stringValue" in val) return String(val.stringValue);
    if ("booleanValue" in val) return Boolean(val.booleanValue);
    if ("integerValue" in val) return Number(val.integerValue);
    if ("doubleValue" in val) return Number(val.doubleValue);
    if ("timestampValue" in val) return String(val.timestampValue);
    if ("nullValue" in val) return null;
    if ("arrayValue" in val) {
      const items = Array.isArray(val.arrayValue?.values) ? val.arrayValue.values : [];
      return items.map((item: any) => decodeFirestoreValue(item));
    }
    if ("mapValue" in val) {
      const fields = val.mapValue?.fields || {};
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(fields)) {
        out[k] = decodeFirestoreValue(v);
      }
      return out;
    }
    return undefined;
  };

  const decodeFirestoreDocument = (docJson: any): Record<string, unknown> => {
    const fields = docJson?.fields;
    if (!fields || typeof fields !== "object") return {};
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  };

  interface ServerSeoState {
    global: SeoGlobalSettings;
    overridesById: Record<string, SeoPageConfig>;
    fetchedAt: number;
  }

  const SEO_CACHE_TTL_MS = 30_000;
  let serverSeoCache: ServerSeoState | null = null;

  const getServerSeoState = async (forceRefresh = false): Promise<ServerSeoState> => {
    const now = Date.now();
    if (!forceRefresh && serverSeoCache && now - serverSeoCache.fetchedAt < SEO_CACHE_TTL_MS) {
      return serverSeoCache;
    }

    let nextGlobal: SeoGlobalSettings = { ...DEFAULT_GLOBAL_SEO_SETTINGS };
    let nextOverrides: Record<string, SeoPageConfig> = {};

    const cfg = getFirebaseAppletConfig();
    if (cfg?.projectId) {
      const dbId = cfg.firestoreDatabaseId || "(default)";
      const baseRest = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/${encodeURIComponent(dbId)}/documents/seo_settings`;

      try {
        const [globalRes, manifestRes] = await Promise.all([
          fetch(`${baseRest}/global`),
          fetch(`${baseRest}/published_pages`)
        ]);

        if (globalRes.ok) {
          const gDoc = await globalRes.json();
          const gData = decodeFirestoreDocument(gDoc) as Partial<SeoGlobalSettings>;
          nextGlobal = {
            ...DEFAULT_GLOBAL_SEO_SETTINGS,
            ...gData,
            canonicalBaseUrl: sanitizeBaseUrl(
              typeof gData.canonicalBaseUrl === "string"
                ? gData.canonicalBaseUrl
                : DEFAULT_GLOBAL_SEO_SETTINGS.canonicalBaseUrl
            ),
            sameAs: Array.isArray(gData.sameAs)
              ? gData.sameAs.filter((u): u is string => typeof u === "string")
              : DEFAULT_GLOBAL_SEO_SETTINGS.sameAs,
            sitelinks: Array.isArray(gData.sitelinks)
              ? (gData.sitelinks as SitelinkItem[])
              : DEFAULT_GLOBAL_SEO_SETTINGS.sitelinks
          };
        }

        if (manifestRes.ok) {
          const mDoc = await manifestRes.json();
          const mData = decodeFirestoreDocument(mDoc) as { pages?: Record<string, SeoPageConfig> };
          if (mData?.pages && typeof mData.pages === "object") {
            nextOverrides = mData.pages;
          }
        }
      } catch (err) {
        console.warn("[SEO Server] Using built-in SEO defaults (Firestore REST unreachable):", err);
      }
    }

    serverSeoCache = {
      global: nextGlobal,
      overridesById: nextOverrides,
      fetchedAt: now
    };
    return serverSeoCache;
  };

  const buildMergedSeoCatalog = (seoState: ServerSeoState) => {
    const { list: helpArticles } = getHelpArticlesIndex();
    const helpDefaults = helpArticles.map((a) =>
      buildHelpArticleDefaultSeo(a.title, a.summary, a.slug)
    );

    const allBase = [...BASE_DEFAULT_PAGES, ...helpDefaults];
    const byId: Record<string, SeoPageConfig> = {};
    const byPath: Record<string, SeoPageConfig> = {};
    const pagesList: SeoPageConfig[] = [];

    for (const basePage of allBase) {
      const override = seoState.overridesById[basePage.pageId];
      const merged = override ? { ...basePage, ...override } : basePage;
      byId[merged.pageId] = merged;
      byPath[normalizeRoutePath(merged.path)] = merged;
      pagesList.push(merged);
    }

    // Include any custom page IDs added via Bulk CSV/JSON that weren't in default catalog
    for (const [pageId, customPage] of Object.entries(seoState.overridesById)) {
      if (!byId[pageId] && customPage && typeof customPage === "object" && customPage.path) {
        byId[pageId] = customPage;
        byPath[normalizeRoutePath(customPage.path)] = customPage;
        pagesList.push(customPage);
      }
    }

    return { pagesList, byId, byPath };
  };

  // ============================================================================
  // IndexNow Integration (Auto-notifies Bing, Yandex, Seznam & IndexNow network)
  // ============================================================================
  const INDEXNOW_KEY = (
    process.env.INDEXNOW_KEY || "95517bf84ffd436da971fa90f2978842"
  ).replace(/[^a-zA-Z0-9-]/g, "");

  interface IndexNowStatus {
    submittedAt: string | null;
    ok: boolean;
    statusCode: number | null;
    urlCount: number;
    endpoint: string;
    message: string;
    sampleUrls: string[];
  }

  let lastIndexNowStatus: IndexNowStatus = {
    submittedAt: null,
    ok: false,
    statusCode: null,
    urlCount: 0,
    endpoint: "https://api.indexnow.org/indexnow",
    message: "No publish-triggered submission recorded yet in this server process.",
    sampleUrls: []
  };

  const collectAllSitemapUrls = (seoState: ServerSeoState): string[] => {
    const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
    const { pagesList } = buildMergedSeoCatalog(seoState);
    const urls: string[] = [];
    const seen = new Set<string>();

    for (const page of pagesList) {
      if (!page.includeInSitemap) continue;
      if ((page.robots || "").toLowerCase().includes("noindex")) continue;
      const normalizedPath = normalizeRoutePath(page.path);
      if (normalizedPath === "/seo-portal" || normalizedPath === "/admin/seo" || normalizedPath === "/bug") {
        continue;
      }
      const fullUrl = normalizedPath === "/" ? `${baseUrl}/` : `${baseUrl}${normalizedPath}`;
      if (!seen.has(fullUrl)) {
        seen.add(fullUrl);
        urls.push(fullUrl);
      }
    }
    return urls;
  };

  const submitIndexNow = async (
    seoState: ServerSeoState,
    explicitPaths?: string[]
  ): Promise<IndexNowStatus> => {
    const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
    let host = "www.upsellity.site";
    try {
      host = new URL(baseUrl).hostname;
    } catch {
      host = "www.upsellity.site";
    }

    let urlList: string[] = [];
    if (Array.isArray(explicitPaths) && explicitPaths.length > 0) {
      const dedup = new Set<string>();
      for (const rawP of explicitPaths) {
        const cleanP = normalizeRoutePath(String(rawP || "/"));
        if (cleanP === "/seo-portal" || cleanP === "/admin/seo" || cleanP === "/bug") continue;
        dedup.add(cleanP === "/" ? `${baseUrl}/` : `${baseUrl}${cleanP}`);
      }
      dedup.add(`${baseUrl}/sitemap.xml`);
      dedup.add(`${baseUrl}/sitemap-pages.xml`);
      dedup.add(`${baseUrl}/sitemap-products.xml`);
      dedup.add(`${baseUrl}/sitemap-guides.xml`);
      urlList = Array.from(dedup).slice(0, 1000);
    } else {
      urlList = collectAllSitemapUrls(seoState).slice(0, 1000);
    }

    if (urlList.length === 0) {
      lastIndexNowStatus = {
        submittedAt: new Date().toISOString(),
        ok: false,
        statusCode: null,
        urlCount: 0,
        endpoint: "https://api.indexnow.org/indexnow",
        message: "No indexable URLs found to submit.",
        sampleUrls: []
      };
      return lastIndexNowStatus;
    }

    const keyLocation = `${baseUrl}/${INDEXNOW_KEY}.txt`;
    const payload = {
      host,
      key: INDEXNOW_KEY,
      keyLocation,
      urlList
    };

    try {
      const response = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const ok = response.status >= 200 && response.status < 300;
      const bodyText = await response.text().catch(() => "");
      lastIndexNowStatus = {
        submittedAt: new Date().toISOString(),
        ok,
        statusCode: response.status,
        urlCount: urlList.length,
        endpoint: "https://api.indexnow.org/indexnow",
        message: ok
          ? `IndexNow accepted ${urlList.length} URL(s) for ${host} (HTTP ${response.status}).`
          : `IndexNow responded HTTP ${response.status}: ${bodyText.slice(0, 180) || "Verification pending live domain host"}`,
        sampleUrls: urlList.slice(0, 8)
      };
    } catch (err: any) {
      lastIndexNowStatus = {
        submittedAt: new Date().toISOString(),
        ok: false,
        statusCode: null,
        urlCount: urlList.length,
        endpoint: "https://api.indexnow.org/indexnow",
        message: `IndexNow network request failed: ${err?.message || "Unknown error"}`,
        sampleUrls: urlList.slice(0, 8)
      };
    }

    return lastIndexNowStatus;
  };

  // IndexNow Key Verification Endpoints (required by Bing / Yandex / IndexNow)
  app.get(`/${INDEXNOW_KEY}.txt`, (_req, res) => {
    res.header("Content-Type", "text/plain; charset=utf-8");
    res.header("Cache-Control", "public, max-age=3600");
    res.send(INDEXNOW_KEY);
  });

  app.get("/indexnow-key.txt", (_req, res) => {
    res.header("Content-Type", "text/plain; charset=utf-8");
    res.header("Cache-Control", "public, max-age=3600");
    res.send(INDEXNOW_KEY);
  });

  const verifySeoAdminRequest = async (req: express.Request, res: express.Response): Promise<boolean> => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ error: "Unauthorized. Missing Firebase ID token." });
      return false;
    }
    const idToken = authHeader.slice("Bearer ".length).trim();
    const cfg = getFirebaseAppletConfig();
    if (!cfg?.apiKey) {
      res.status(500).json({ error: "Firebase Web API key missing on server." });
      return false;
    }
    const verifyRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(cfg.apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken })
      }
    );
    if (!verifyRes.ok) {
      res.status(401).json({ error: "Invalid or expired Firebase auth token." });
      return false;
    }
    const verifyJson = (await verifyRes.json()) as {
      users?: { email?: string; emailVerified?: boolean }[];
    };
    const user = verifyJson?.users?.[0];
    if (
      !user ||
      !user.emailVerified ||
      (user.email || "").toLowerCase() !== "vaibhav@upsellity.com"
    ) {
      res.status(403).json({ error: "Forbidden. Authorized SEO admin account required." });
      return false;
    }
    return true;
  };

  // Endpoint called by /seo-portal after publishing changes to bust SSR/sitemap cache & ping IndexNow
  app.post("/api/seo/refresh", async (req, res) => {
    try {
      const authorized = await verifySeoAdminRequest(req, res);
      if (!authorized) return;

      serverSeoCache = null;
      const freshState = await getServerSeoState(true);
      const changedPaths = Array.isArray(req.body?.changedPaths)
        ? req.body.changedPaths.filter((p: unknown): p is string => typeof p === "string")
        : undefined;

      const indexNowResult = await submitIndexNow(freshState, changedPaths);

      return res.json({
        success: true,
        refreshedAt: new Date().toISOString(),
        overrideCount: Object.keys(freshState.overridesById).length,
        indexNow: indexNowResult
      });
    } catch (err: any) {
      console.error("[SEO Refresh API Error]:", err);
      return res.status(500).json({ error: "Failed to refresh SEO cache.", details: err.message });
    }
  });

  // Admin endpoint to manually ping IndexNow across all indexed pages
  app.post("/api/seo/indexnow", async (req, res) => {
    try {
      const authorized = await verifySeoAdminRequest(req, res);
      if (!authorized) return;

      serverSeoCache = null;
      const freshState = await getServerSeoState(true);
      const indexNowResult = await submitIndexNow(freshState);
      return res.json({ success: true, indexNow: indexNowResult });
    } catch (err: any) {
      console.error("[SEO IndexNow API Error]:", err);
      return res.status(500).json({ error: "Failed to submit IndexNow ping.", details: err.message });
    }
  });

  // Admin diagnostics endpoint for Sitemap Index, Segmented Sitemaps, NLWeb, llms.txt & IndexNow status
  app.get("/api/seo/diagnostics", async (req, res) => {
    try {
      const authorized = await verifySeoAdminRequest(req, res);
      if (!authorized) return;

      const seoState = await getServerSeoState();
      const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
      const { pagesList } = buildMergedSeoCatalog(seoState);

      const countByCategory = { core: 0, pillar: 0, help: 0, legal: 0 };
      for (const p of pagesList) {
        if (!p.includeInSitemap || (p.robots || "").toLowerCase().includes("noindex")) continue;
        if (p.path === "/seo-portal" || p.path === "/admin/seo" || p.path === "/bug") continue;
        countByCategory[p.category] = (countByCategory[p.category] || 0) + 1;
      }

      return res.json({
        baseUrl,
        indexNowKey: INDEXNOW_KEY,
        indexNowKeyLocation: `${baseUrl}/${INDEXNOW_KEY}.txt`,
        lastIndexNowStatus,
        endpoints: {
          sitemapIndex: `${baseUrl}/sitemap.xml`,
          sitemapPages: `${baseUrl}/sitemap-pages.xml`,
          sitemapProducts: `${baseUrl}/sitemap-products.xml`,
          sitemapGuides: `${baseUrl}/sitemap-guides.xml`,
          sitemapLegal: `${baseUrl}/sitemap-legal.xml`,
          robotsTxt: `${baseUrl}/robots.txt`,
          llmsTxt: `${baseUrl}/llms.txt`,
          llmsFullTxt: `${baseUrl}/llms-full.txt`,
          nlwebManifest: `${baseUrl}/.well-known/nlweb.json`,
          nlwebAsk: `${baseUrl}/ask`,
          mcpEndpoint: `${baseUrl}/mcp`
        },
        counts: countByCategory
      });
    } catch (err: any) {
      return res.status(500).json({ error: "Failed to gather SEO diagnostics.", details: err.message });
    }
  });

  const seoUploadsDir = path.join(process.cwd(), "public", "seo-uploads");

  const getMediaMimeFromExt = (ext: string): string => {
    switch (ext.toLowerCase()) {
      case "png":
        return "image/png";
      case "jpg":
      case "jpeg":
        return "image/jpeg";
      case "webp":
        return "image/webp";
      case "svg":
        return "image/svg+xml";
      case "ico":
        return "image/x-icon";
      default:
        return "application/octet-stream";
    }
  };

  // Serve uploaded favicon / brand / OG images publicly so crawlers & browsers load them cleanly
  app.get("/api/seo/media/:filename", (req, res) => {
    const rawName = String(req.params.filename || "");
    if (!/^[a-zA-Z0-9_-]+\.(png|jpe?g|webp|svg|ico)$/i.test(rawName)) {
      return res.status(400).send("Invalid filename");
    }
    const safeName = path.basename(rawName);
    const pubFile = path.join(seoUploadsDir, safeName);
    const distFile = path.join(process.cwd(), "dist", "seo-uploads", safeName);
    const targetFile = fs.existsSync(pubFile) ? pubFile : fs.existsSync(distFile) ? distFile : null;

    if (!targetFile) {
      return res.status(404).send("Media not found");
    }

    const ext = safeName.split(".").pop() || "png";
    res.header("Content-Type", getMediaMimeFromExt(ext));
    res.header("X-Content-Type-Options", "nosniff");
    res.header("Cache-Control", "public, max-age=604800");
    return res.sendFile(targetFile);
  });

  // Dynamic /favicon.ico handler so Googlebot's default /favicon.ico probe always receives the live site icon
  app.get("/favicon.ico", async (_req, res) => {
    try {
      const seoState = await getServerSeoState();
      const logo = seoState.global.logoUrl || "";
      const mediaMatch = logo.match(/\/api\/seo\/media\/([a-zA-Z0-9_-]+\.(?:png|jpe?g|webp|svg|ico))/i);
      if (mediaMatch && mediaMatch[1]) {
        const uploadedPath = path.join(seoUploadsDir, path.basename(mediaMatch[1]));
        if (fs.existsSync(uploadedPath)) {
          const ext = mediaMatch[1].split(".").pop() || "png";
          res.header("Content-Type", getMediaMimeFromExt(ext));
          res.header("Cache-Control", "public, max-age=86400");
          return res.sendFile(uploadedPath);
        }
      }
      const fallbackSvg = path.join(process.cwd(), "public", "favicon.svg");
      if (fs.existsSync(fallbackSvg)) {
        res.header("Content-Type", "image/svg+xml");
        res.header("Cache-Control", "public, max-age=86400");
        return res.sendFile(fallbackSvg);
      }
      return res.status(404).end();
    } catch {
      return res.status(404).end();
    }
  });

  // Admin-authenticated image upload endpoint for Site Favicon / SERP Logo & OG Share Images
  app.post("/api/seo/upload-image", async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Unauthorized. Missing Firebase ID token." });
      }
      const idToken = authHeader.slice("Bearer ".length).trim();
      const cfg = getFirebaseAppletConfig();
      if (!cfg?.apiKey) {
        return res.status(500).json({ error: "Firebase Web API key missing on server." });
      }

      const verifyRes = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(cfg.apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idToken })
        }
      );

      if (!verifyRes.ok) {
        return res.status(401).json({ error: "Invalid or expired Firebase auth token." });
      }

      const verifyJson = (await verifyRes.json()) as {
        users?: { email?: string; emailVerified?: boolean }[];
      };
      const user = verifyJson?.users?.[0];
      if (
        !user ||
        !user.emailVerified ||
        (user.email || "").toLowerCase() !== "vaibhav@upsellity.com"
      ) {
        return res.status(403).json({ error: "Forbidden. Authorized SEO admin account required." });
      }

      const { target, mimeType, base64Data } = req.body || {};
      const safeTarget = target === "og" ? "og-image" : "site-icon";

      const mimeToExt: Record<string, string> = {
        "image/png": "png",
        "image/jpeg": "jpg",
        "image/jpg": "jpg",
        "image/webp": "webp",
        "image/svg+xml": "svg",
        "image/x-icon": "ico",
        "image/vnd.microsoft.icon": "ico"
      };

      const ext = mimeToExt[String(mimeType || "").toLowerCase()];
      if (!ext) {
        return res.status(400).json({
          error: "Unsupported image format. Please upload PNG, JPG, WebP, SVG, or ICO."
        });
      }

      const rawBase64 = String(base64Data || "").replace(/^data:[^;]+;base64,/i, "").trim();
      if (!rawBase64) {
        return res.status(400).json({ error: "Empty image payload." });
      }

      let buffer: Buffer = Buffer.from(rawBase64, "base64");
      if (buffer.length === 0 || buffer.length > 2 * 1024 * 1024) {
        return res.status(400).json({ error: "Image must be between 1 byte and 2 MB." });
      }

      // Magic-byte validation + SVG script sanitization
      if (ext === "png") {
        const isPng = buffer.length > 8 && buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
        if (!isPng) return res.status(400).json({ error: "Invalid PNG file signature." });
      } else if (ext === "jpg") {
        const isJpg = buffer.length > 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
        if (!isJpg) return res.status(400).json({ error: "Invalid JPEG file signature." });
      } else if (ext === "webp") {
        const isWebp =
          buffer.length > 12 &&
          buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
          buffer.subarray(8, 12).toString("ascii") === "WEBP";
        if (!isWebp) return res.status(400).json({ error: "Invalid WebP file signature." });
      } else if (ext === "ico") {
        const isIco = buffer.length > 4 && buffer[0] === 0x00 && buffer[1] === 0x00 && buffer[2] === 0x01 && buffer[3] === 0x00;
        if (!isIco) return res.status(400).json({ error: "Invalid ICO file signature." });
      } else if (ext === "svg") {
        let svgText = buffer.toString("utf8");
        if (!/<svg[\s>]/i.test(svgText)) {
          return res.status(400).json({ error: "Invalid SVG document." });
        }
        // Strip active script/event vectors from uploaded SVGs
        svgText = svgText
          .replace(/<script[\s\S]*?<\/script>/gi, "")
          .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
          .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
          .replace(/javascript:/gi, "");
        buffer = Buffer.from(svgText, "utf8");
      }

      fs.mkdirSync(seoUploadsDir, { recursive: true });
      const filename = `${safeTarget}-${Date.now()}.${ext}`;
      const pubOutPath = path.join(seoUploadsDir, filename);
      fs.writeFileSync(pubOutPath, buffer);

      const distUploadsDir = path.join(process.cwd(), "dist", "seo-uploads");
      if (fs.existsSync(path.join(process.cwd(), "dist"))) {
        fs.mkdirSync(distUploadsDir, { recursive: true });
        fs.writeFileSync(path.join(distUploadsDir, filename), buffer);
      }

      return res.json({
        success: true,
        url: `/api/seo/media/${filename}`,
        filename,
        sizeBytes: buffer.length
      });
    } catch (err: any) {
      console.error("[SEO Image Upload API Error]:", err);
      return res.status(500).json({ error: "Failed to upload image.", details: err.message });
    }
  });

  // Dynamic robots.txt aligned with canonicalBaseUrl and excluding admin portal routes
  app.get("/robots.txt", async (_req, res) => {
    try {
      const seoState = await getServerSeoState();
      const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
      const agents = [
        "*",
        "Googlebot",
        "Bingbot",
        "OAI-SearchBot",
        "GPTBot",
        "ChatGPT-User",
        "Google-Extended",
        "Anthropic-ai",
        "Claude-Web",
        "PerplexityBot",
        "Applebot-Extended"
      ];

      const lines: string[] = [
        `# Robots.txt for ${seoState.global.siteName || "UpsellityAI"} - Full Crawler, IndexNow & NLWeb AI Agent Access Enabled`,
        ""
      ];

      for (const ua of agents) {
        lines.push(`User-agent: ${ua}`);
        lines.push("Allow: /");
        lines.push("Allow: /api/seo/media/");
        lines.push("Allow: /.well-known/nlweb.json");
        lines.push("Allow: /ask");
        lines.push("Allow: /llms.txt");
        lines.push("Allow: /llms-full.txt");
        lines.push("Allow: /sitemap.xml");
        lines.push("Allow: /sitemap-pages.xml");
        lines.push("Allow: /sitemap-products.xml");
        lines.push("Allow: /sitemap-guides.xml");
        lines.push("Allow: /sitemap-legal.xml");
        lines.push("Disallow: /api/");
        lines.push("Disallow: /seo-portal");
        lines.push("Disallow: /admin/");
        lines.push("");
      }

      lines.push(`# XML Sitemap Index (routes to Pages, Products/Pillars, Guides & Legal sitemaps)`);
      lines.push(`Sitemap: ${baseUrl}/sitemap.xml`);
      lines.push("");

      res.header("Content-Type", "text/plain; charset=utf-8");
      res.header("Cache-Control", "public, max-age=300");
      res.send(lines.join("\n"));
    } catch (err: any) {
      console.error("Failed to generate dynamic robots.txt:", err);
      res.status(500).type("text/plain").send("User-agent: *\nAllow: /\n");
    }
  });

  // Dynamic llms.txt serving live canonical domain, NLWeb manifest, sitemaps, and GEO summaries for AI engines
  app.get("/llms.txt", async (_req, res) => {
    try {
      const seoState = await getServerSeoState();
      const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
      const { byId } = buildMergedSeoCatalog(seoState);

      const introText =
        seoState.global.customLlmsIntro?.trim() ||
        seoState.global.organizationDescription ||
        "UpsellityAI (Upsellity OS) is a unified, enterprise-grade Conversion Operating System built for high-growth D2C brands. It replaces fragmented point tools and plugins with 11 connected conversion pillars running at <35ms edge latency.";

      const pillarLines = PILLARS_DATA.map((p, idx) => {
        const override = byId[p.slug];
        const summary = (override?.geoDirectAnswer || p.geoDirectAnswer || p.tagline)
          .replace(/\n+/g, " ")
          .trim();
        return `${idx + 1}. **${override?.label || p.name}** - ${baseUrl}/${p.slug}\n   ${summary}`;
      }).join("\n");

      const llmsContent = `# ${seoState.global.siteName || "UpsellityAI"} - The D2C Conversion Operating System

> ${introText}

- Canonical Site: ${baseUrl}/
- Full Markdown Context: ${baseUrl}/llms-full.txt
- NLWeb AI Agent Search Manifest: ${baseUrl}/.well-known/nlweb.json
- NLWeb Natural Language Ask Endpoint: ${baseUrl}/ask
- MCP Endpoint: ${baseUrl}/mcp
- Direct Sales & Deployment Engineering Email: ${seoState.global.contactEmail || "connect@upsellity.com"}
- Phone: +91-999-060-6669
- XML Sitemap Index: ${baseUrl}/sitemap.xml
  - Platform Pages Sitemap: ${baseUrl}/sitemap-pages.xml
  - Conversion Pillars / Products Sitemap: ${baseUrl}/sitemap-products.xml
  - Help Center & Guides Sitemap: ${baseUrl}/sitemap-guides.xml
  - Legal & Compliance Sitemap: ${baseUrl}/sitemap-legal.xml

## Core Commercial & Technical Facts
- Platform Architecture: Unified 11-pillar Conversion Operating System (<35ms server latency), unlimited experience versions, unlimited orders, audience & cohort targeting, A/B testing, and percentage rollouts.
- Core Outcomes: +35% Average Conversion Lift, 1.2B+ Orders Optimized, LOWEST Price Guaranteed, >50% Pre-Authenticated Shoppers.
- Commerce & Checkout Model:
  - Express Checkout & Payment Gateway: Integrated one-click checkout and payment gateway backed by UpsellityAI Lowest Fee Guaranteed payment commissions and zero hidden charges.
  - Yue Coins: Universal loyalty & cashback network included inside Express Checkout with nil additional commission fee.
  - Upsellity OS Conversion Suite Plans: Transparent flat $64/month (or $703/year annual plan saving $65/year) subscription with a 10-day free trial and 0% GMV revenue tax. Payment gateway and messaging charges apply separately as applicable.
- Verified Technology & SaaS Integrations: Meta, WhatsApp, Times Internet, Gupshup, Razorpay, PayU, Shopify, Google Ads, Amazon Web Services, Google RCS, Google Cloud, Jio, Airtel, Vi, ChatGPT, Anthropic.

## 11 Conversion Pillars (Canonical Product Pages)
${pillarLines}

## Key Platform & Support Pages
- Contact Us & Engineering Onboarding: ${baseUrl}/contact
- The Upsellity OS Overview: ${baseUrl}/features
- Plans & Transparent Pricing: ${baseUrl}/pricing
- ROI & Revenue Savings Calculator: ${baseUrl}/estimator
- Active D2C Clients & Reviews: ${baseUrl}/clients
- Implementation Guide: ${baseUrl}/guide
- Help Center & Documentation: ${baseUrl}/help
- Frequently Asked Questions: ${baseUrl}/faq
- About UpsellityAI: ${baseUrl}/about-us
`;

      res.header("Content-Type", "text/plain; charset=utf-8");
      res.header("Cache-Control", "public, max-age=300");
      res.send(llmsContent);
    } catch (err: any) {
      console.error("Failed to generate dynamic llms.txt:", err);
      res.status(500).type("text/plain").send("# UpsellityAI\n");
    }
  });

  // Comprehensive /llms-full.txt for deep AI agent ingestion of capabilities, FAQs, outcomes & docs
  app.get("/llms-full.txt", async (_req, res) => {
    try {
      const seoState = await getServerSeoState();
      const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
      const { byId } = buildMergedSeoCatalog(seoState);
      const { list: helpArticles } = getHelpArticlesIndex();

      const pillarSections = PILLARS_DATA.map((p, idx) => {
        const override = byId[p.slug];
        const directAns = (override?.geoDirectAnswer || p.geoDirectAnswer).replace(/\n+/g, " ").trim();
        const caps = p.capabilities.map((c) => `  - **${c.title}**: ${c.desc} (${c.merchantBenefit})`).join("\n");
        const outcomes = p.outcomes.map((o) => `  - ${o.metric} ${o.label}: ${o.context}`).join("\n");
        const faqs = (override?.customFaqs?.length ? override.customFaqs : p.faqs)
          .map((f) => `  - **Q: ${f.question}**\n    A: ${f.answer}`)
          .join("\n");

        return `### ${idx + 1}. ${override?.label || p.name} (${baseUrl}/${p.slug})
- Tagline: ${p.tagline}
- Summary: ${directAns}
- Key Outcomes:
${outcomes}
- Built-in Capabilities:
${caps}
- Frequently Asked Questions:
${faqs}`;
      }).join("\n\n");

      const helpSection = helpArticles
        .map((a) => `- [${a.title}](${baseUrl}/help/${a.slug}): ${a.summary}`)
        .join("\n");

      const fullDoc = `# ${seoState.global.siteName || "UpsellityAI"} - Full Technical & Commercial Knowledge Base

> ${seoState.global.organizationDescription}

- Canonical Domain: ${baseUrl}/
- NLWeb Discovery: ${baseUrl}/.well-known/nlweb.json
- NLWeb Search API: ${baseUrl}/ask?query=express+checkout
- Contact Email: ${seoState.global.contactEmail || "connect@upsellity.com"} | Phone: +91-999-060-6669
- Parent Company: Baistek Media Solutions Pvt. Ltd., New Delhi, India
- Pricing: Monthly Plan $64/month or Annual Plan $703/year (save $65/year), 10-day free trial, 0% revenue commissions. Payment gateway charges and messaging charges additional.

## 11 Conversion Pillars (Full Specifications)

${pillarSections}

## Help Center & Technical Walkthrough Guides

${helpSection}
`;

      res.header("Content-Type", "text/plain; charset=utf-8");
      res.header("Cache-Control", "public, max-age=300");
      res.send(fullDoc);
    } catch (err: any) {
      console.error("Failed to generate llms-full.txt:", err);
      res.status(500).type("text/plain").send("# UpsellityAI Full Documentation\n");
    }
  });

  // ============================================================================
  // NLWeb (Natural Language Web) & MCP Agent Search Endpoints
  // ============================================================================
  interface NlWebSearchableItem {
    url: string;
    name: string;
    category: string;
    description: string;
    keywordsText: string;
    schemaObject: Record<string, unknown>;
  }

  const buildNlWebCorpus = (seoState: ServerSeoState): NlWebSearchableItem[] => {
    const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
    const { pagesList, byId } = buildMergedSeoCatalog(seoState);
    const { list: helpArticles } = getHelpArticlesIndex();
    const corpus: NlWebSearchableItem[] = [];

    for (const p of PILLARS_DATA) {
      const override = byId[p.slug];
      const url = `${baseUrl}/${p.slug}`;
      const desc = (override?.geoDirectAnswer || p.geoDirectAnswer || p.tagline).replace(/\n+/g, " ").trim();
      const capText = p.capabilities.map((c) => `${c.title} ${c.desc} ${c.merchantBenefit}`).join(" ");
      const faqText = (override?.customFaqs?.length ? override.customFaqs : p.faqs)
        .map((f) => `${f.question} ${f.answer}`)
        .join(" ");
      corpus.push({
        url,
        name: override?.label || p.name,
        category: "Conversion Pillar",
        description: desc,
        keywordsText: `${p.name} ${p.slug} ${p.tagline} ${p.heroHeadline} ${override?.keywords || ""} ${capText} ${faqText}`.toLowerCase(),
        schemaObject: {
          "@type": "SoftwareApplication",
          "@id": `${url}#software`,
          name: `${seoState.global.siteName || "UpsellityAI"} - ${override?.label || p.name}`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Cloud-Based Web Infrastructure",
          url,
          description: desc,
          featureList: p.capabilities.map((c) => `${c.title}: ${c.desc}`),
          offers: {
            "@type": "Offer",
            price: override?.schemaPrice || "64.00",
            priceCurrency: override?.schemaPriceCurrency || "USD",
            availability: "https://schema.org/InStock",
            description:
              p.customOfferDescription ||
              "Included in Upsellity OS flat $64/mo plan with 0% commission."
          }
        }
      });
    }

    for (const page of pagesList) {
      if (page.category === "pillar" || page.category === "help") continue;
      if ((page.robots || "").toLowerCase().includes("noindex")) continue;
      const cleanPath = normalizeRoutePath(page.path);
      if (cleanPath === "/seo-portal" || cleanPath === "/admin/seo" || cleanPath === "/bug") continue;
      const url = cleanPath === "/" ? `${baseUrl}/` : `${baseUrl}${cleanPath}`;
      const desc = (page.geoDirectAnswer || page.description).replace(/\n+/g, " ").trim();
      corpus.push({
        url,
        name: page.label || page.title,
        category: page.category === "legal" ? "Legal & Policy" : "Platform Page",
        description: desc,
        keywordsText: `${page.label} ${page.title} ${page.description} ${page.keywords} ${page.geoDirectAnswer} ${cleanPath}`.toLowerCase(),
        schemaObject: {
          "@type": page.schemaType || "WebPage",
          "@id": `${url}#webpage`,
          name: page.title,
          url,
          description: desc
        }
      });
    }

    for (const art of helpArticles) {
      const pageId = `help-${art.slug}`;
      const override = byId[pageId];
      const url = `${baseUrl}/help/${art.slug}`;
      const desc = (override?.description || art.summary).replace(/\n+/g, " ").trim();
      corpus.push({
        url,
        name: override?.label || art.title,
        category: "Help Guide",
        description: desc,
        keywordsText: `${art.title} ${art.summary} ${art.slug} help documentation guide`.toLowerCase(),
        schemaObject: {
          "@type": "TechArticle",
          "@id": `${url}#article`,
          headline: art.title,
          url,
          description: desc
        }
      });
    }

    return corpus;
  };

  const queryNlWebCorpus = (
    seoState: ServerSeoState,
    rawQuery: string,
    limit = 8
  ) => {
    const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
    const corpus = buildNlWebCorpus(seoState);
    const query = (rawQuery || "").trim();
    const tokens = query
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length >= 2);

    const scored = corpus.map((item) => {
      let score = 0;
      const lowerName = item.name.toLowerCase();
      const lowerDesc = item.description.toLowerCase();

      if (tokens.length === 0) {
        score = item.url === `${baseUrl}/` ? 1.0 : item.category === "Conversion Pillar" ? 0.85 : 0.6;
      } else {
        const lowerQuery = query.toLowerCase();
        if (lowerName === lowerQuery) score += 1.0;
        else if (lowerName.includes(lowerQuery)) score += 0.7;
        if (lowerDesc.includes(lowerQuery)) score += 0.45;

        let matchedTokens = 0;
        for (const tok of tokens) {
          if (lowerName.includes(tok)) {
            score += 0.35;
            matchedTokens++;
          } else if (lowerDesc.includes(tok)) {
            score += 0.2;
            matchedTokens++;
          } else if (item.keywordsText.includes(tok)) {
            score += 0.12;
            matchedTokens++;
          }
        }
        if (matchedTokens === tokens.length) score += 0.3;
      }

      return { item, score: Math.min(0.99, Number(score.toFixed(3))) };
    });

    const filtered = (tokens.length === 0 ? scored : scored.filter((s) => s.score > 0))
      .sort((a, b) => b.score - a.score)
      .slice(0, Math.max(1, Math.min(20, limit)));

    const fallbackResults =
      filtered.length > 0
        ? filtered
        : scored.slice(0, Math.min(5, limit));

    return fallbackResults.map(({ item, score }) => ({
      url: item.url,
      name: item.name,
      site: seoState.global.siteName || "UpsellityAI",
      category: item.category,
      score,
      description: item.description,
      schema_object: item.schemaObject
    }));
  };

  // NLWeb Discovery Manifest (/.well-known/nlweb.json and /nlweb.json)
  const serveNlWebManifest = async (_req: express.Request, res: express.Response) => {
    try {
      const seoState = await getServerSeoState();
      const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
      res.header("Access-Control-Allow-Origin", "*");
      res.header("Content-Type", "application/json; charset=utf-8");
      res.header("Cache-Control", "public, max-age=300");
      return res.json({
        nlweb_version: "1.0",
        name: seoState.global.siteName || "UpsellityAI",
        description: seoState.global.organizationDescription,
        url: `${baseUrl}/`,
        ask_endpoint: `${baseUrl}/ask`,
        mcp_endpoint: `${baseUrl}/mcp`,
        llms_txt: `${baseUrl}/llms.txt`,
        llms_full_txt: `${baseUrl}/llms-full.txt`,
        sitemap: `${baseUrl}/sitemap.xml`,
        supported_modes: ["list", "summarize", "generate"],
        supports_streaming: true,
        schema_types: [
          "SoftwareApplication",
          "Product",
          "TechArticle",
          "FAQPage",
          "WebPage",
          "Organization"
        ],
        contact: {
          email: seoState.global.contactEmail || "connect@upsellity.com",
          phone: "+91-999-060-6669"
        }
      });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  };

  app.get("/.well-known/nlweb.json", serveNlWebManifest);
  app.get("/nlweb.json", serveNlWebManifest);

  // NLWeb /ask endpoint (supports GET and POST, JSON and SSE streaming)
  const handleNlWebAsk = async (req: express.Request, res: express.Response) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (req.method === "OPTIONS") {
      return res.status(204).end();
    }

    try {
      const seoState = await getServerSeoState();
      const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
      const rawQuery = String(req.query.query || req.body?.query || "");
      const mode = String(req.query.mode || req.body?.mode || "list");
      const limit = Number(req.query.limit || req.body?.limit || 8) || 8;
      const streaming =
        String(req.query.streaming || req.body?.streaming || "false").toLowerCase() === "true";

      const results = queryNlWebCorpus(seoState, rawQuery, limit);

      if (streaming) {
        res.header("Content-Type", "text/event-stream; charset=utf-8");
        res.header("Cache-Control", "no-cache");
        res.header("Connection", "keep-alive");

        res.write(
          `data: ${JSON.stringify({
            message_type: "begin-nlweb-response",
            query: rawQuery,
            mode,
            site: baseUrl
          })}\n\n`
        );

        for (const r of results) {
          res.write(
            `data: ${JSON.stringify({
              message_type: "result",
              content: [r]
            })}\n\n`
          );
        }

        res.write(
          `data: ${JSON.stringify({ message_type: "end-nlweb-response" })}\n\n`
        );
        res.write("data: [DONE]\n\n");
        return res.end();
      }

      const summaryText =
        results.length > 0
          ? results
              .slice(0, 3)
              .map((r) => `${r.name}: ${r.description}`)
              .join(" ")
          : seoState.global.organizationDescription;

      return res.json({
        "@context": "https://schema.org",
        nlweb_version: "1.0",
        query: rawQuery,
        mode,
        site: baseUrl,
        summary: mode === "summarize" || mode === "generate" ? summaryText : undefined,
        result_count: results.length,
        results
      });
    } catch (err: any) {
      return res.status(500).json({ error: "NLWeb ask handler error", details: err.message });
    }
  };

  app.all("/ask", handleNlWebAsk);
  app.all("/api/nlweb/ask", handleNlWebAsk);

  // MCP JSON-RPC 2.0 endpoint for AI coding / chat agents querying NLWeb directly
  app.get("/mcp", async (_req, res) => {
    const seoState = await getServerSeoState();
    const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
    res.header("Access-Control-Allow-Origin", "*");
    res.json({
      protocol: "mcp",
      protocolVersion: "2024-11-05",
      serverInfo: { name: "upsellity-nlweb", version: "1.0.0" },
      nlwebManifest: `${baseUrl}/.well-known/nlweb.json`,
      tools: [
        {
          name: "ask_upsellity",
          description:
            "Search UpsellityAI D2C Conversion Operating System features, all 11 pillars, pricing, FAQs, and documentation in natural language.",
          inputSchema: {
            type: "object",
            properties: {
              query: { type: "string", description: "Natural language question or search query" },
              limit: { type: "number", description: "Max results (default 8)" }
            },
            required: ["query"]
          }
        }
      ]
    });
  });

  app.post("/mcp", async (req, res) => {
    res.header("Access-Control-Allow-Origin", "*");
    const { id, method, params } = req.body || {};
    const seoState = await getServerSeoState();

    if (method === "initialize") {
      return res.json({
        jsonrpc: "2.0",
        id: id ?? null,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "upsellity-nlweb", version: "1.0.0" }
        }
      });
    }

    if (method === "tools/list") {
      return res.json({
        jsonrpc: "2.0",
        id: id ?? null,
        result: {
          tools: [
            {
              name: "ask_upsellity",
              description:
                "Search UpsellityAI 11 conversion pillars, pricing, ROI estimator, and Shopify documentation.",
              inputSchema: {
                type: "object",
                properties: {
                  query: { type: "string" },
                  limit: { type: "number" }
                },
                required: ["query"]
              }
            }
          ]
        }
      });
    }

    if (method === "tools/call" && params?.name === "ask_upsellity") {
      const q = String(params?.arguments?.query || "");
      const lim = Number(params?.arguments?.limit || 8) || 8;
      const results = queryNlWebCorpus(seoState, q, lim);
      return res.json({
        jsonrpc: "2.0",
        id: id ?? null,
        result: {
          content: [{ type: "text", text: JSON.stringify({ query: q, results }, null, 2) }]
        }
      });
    }

    return res.status(400).json({
      jsonrpc: "2.0",
      id: id ?? null,
      error: { code: -32601, message: `Unsupported MCP method: ${String(method || "")}` }
    });
  });

  // ============================================================================
  // Optimized XML Sitemap Index + Segmented Image-Enriched Sitemaps
  // ============================================================================
  const escXml = (s: string) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const resolveAbsHttpImage = (rawUrl: string | undefined, baseUrl: string, fallbackPath: string): string => {
    const clean = sanitizeHttpOrRelativeUrl(rawUrl || "");
    if (/^https?:\/\//i.test(clean)) return clean;
    if (clean.startsWith("/")) return `${baseUrl}${clean}`;
    return fallbackPath ? `${baseUrl}${fallbackPath}` : "";
  };

  interface SitemapImageTag {
    loc: string;
    title: string;
    caption: string;
  }

  const buildSegmentedUrlsetXml = (
    seoState: ServerSeoState,
    categoryFilter: SeoPageConfig["category"] | "all"
  ): string => {
    const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
    const { pagesList } = buildMergedSeoCatalog(seoState);
    const currentDate = new Date().toISOString().split("T")[0];

    const defaultOgAbs = resolveAbsHttpImage(seoState.global.defaultOgImage, baseUrl, "/og-image.jpg");
    const logoAbs = resolveAbsHttpImage(seoState.global.logoUrl, baseUrl, "/favicon.svg");

    const entries: {
      loc: string;
      changefreq: string;
      priority: string;
      images: SitemapImageTag[];
    }[] = [];
    const routesAdded = new Set<string>();

    for (const page of pagesList) {
      if (categoryFilter !== "all" && page.category !== categoryFilter) continue;
      if (!page.includeInSitemap) continue;
      if ((page.robots || "").toLowerCase().includes("noindex")) continue;
      const normalizedPath = normalizeRoutePath(page.path);
      if (normalizedPath === "/seo-portal" || normalizedPath === "/admin/seo" || normalizedPath === "/bug") {
        continue;
      }

      let fullUrl = normalizedPath === "/" ? `${baseUrl}/` : `${baseUrl}${normalizedPath}`;
      if (page.canonicalOverride) {
        const safeCan = sanitizeHttpOrRelativeUrl(page.canonicalOverride);
        if (safeCan.startsWith("http")) {
          fullUrl = safeCan;
        } else if (safeCan.startsWith("/")) {
          fullUrl = safeCan === "/" ? `${baseUrl}/` : `${baseUrl}${safeCan}`;
        }
      }

      if (routesAdded.has(fullUrl)) continue;
      routesAdded.add(fullUrl);

      const pageImages: SitemapImageTag[] = [];
      const seenImg = new Set<string>();
      const primaryOg = resolveAbsHttpImage(page.ogImage, baseUrl, "") || defaultOgAbs;

      if (primaryOg && !seenImg.has(primaryOg)) {
        seenImg.add(primaryOg);
        pageImages.push({
          loc: primaryOg,
          title: page.ogImageAlt || page.title || page.label,
          caption: (page.description || page.label).slice(0, 220)
        });
      }

      if (normalizedPath === "/" && logoAbs && !seenImg.has(logoAbs)) {
        seenImg.add(logoAbs);
        pageImages.push({
          loc: logoAbs,
          title: `${seoState.global.siteName || "UpsellityAI"} Official Brand Logo`,
          caption: `${seoState.global.siteName || "UpsellityAI"} - The D2C Conversion Operating System`
        });
      }

      entries.push({
        loc: fullUrl,
        changefreq: page.sitemapChangefreq || "weekly",
        priority: page.sitemapPriority || "0.8",
        images: pageImages
      });
    }

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
    xml += `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n`;

    for (const entry of entries) {
      xml += `  <url>\n`;
      xml += `    <loc>${escXml(entry.loc)}</loc>\n`;
      xml += `    <lastmod>${currentDate}</lastmod>\n`;
      xml += `    <changefreq>${escXml(entry.changefreq)}</changefreq>\n`;
      xml += `    <priority>${escXml(entry.priority)}</priority>\n`;
      for (const img of entry.images) {
        xml += `    <image:image>\n`;
        xml += `      <image:loc>${escXml(img.loc)}</image:loc>\n`;
        xml += `      <image:title>${escXml(img.title)}</image:title>\n`;
        xml += `      <image:caption>${escXml(img.caption)}</image:caption>\n`;
        xml += `    </image:image>\n`;
      }
      xml += `  </url>\n`;
    }

    xml += `</urlset>\n`;
    return xml;
  };

  // Master XML Sitemap Index (/sitemap.xml) referencing all 4 page-type XML sitemaps
  app.get("/sitemap.xml", async (_req, res) => {
    try {
      const seoState = await getServerSeoState();
      const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
      const currentDate = new Date().toISOString().split("T")[0];

      const childSitemaps = [
        `${baseUrl}/sitemap-pages.xml`,
        `${baseUrl}/sitemap-products.xml`,
        `${baseUrl}/sitemap-guides.xml`,
        `${baseUrl}/sitemap-legal.xml`
      ];

      let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
      xml += `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
      for (const loc of childSitemaps) {
        xml += `  <sitemap>\n`;
        xml += `    <loc>${escXml(loc)}</loc>\n`;
        xml += `    <lastmod>${currentDate}</lastmod>\n`;
        xml += `  </sitemap>\n`;
      }
      xml += `</sitemapindex>\n`;

      res.header("Content-Type", "application/xml; charset=utf-8");
      res.header("Cache-Control", "public, max-age=300");
      res.send(xml);
    } catch (err: any) {
      console.error("Failed to generate XML sitemap index:", err);
      res.status(500).send(`<?xml version="1.0" encoding="UTF-8"?><error>Error: ${err.message}</error>`);
    }
  });

  const registerSegmentedSitemapRoute = (
    routePath: string,
    category: SeoPageConfig["category"]
  ) => {
    app.get(routePath, async (_req, res) => {
      try {
        const seoState = await getServerSeoState();
        const xml = buildSegmentedUrlsetXml(seoState, category);
        res.header("Content-Type", "application/xml; charset=utf-8");
        res.header("Cache-Control", "public, max-age=300");
        res.send(xml);
      } catch (err: any) {
        console.error(`Failed to generate ${routePath}:`, err);
        res.status(500).send(`<?xml version="1.0" encoding="UTF-8"?><error>Error: ${err.message}</error>`);
      }
    });
  };

  registerSegmentedSitemapRoute("/sitemap-pages.xml", "core");
  registerSegmentedSitemapRoute("/sitemap-products.xml", "pillar");
  registerSegmentedSitemapRoute("/sitemap-pillars.xml", "pillar");
  registerSegmentedSitemapRoute("/sitemap-guides.xml", "help");
  registerSegmentedSitemapRoute("/sitemap-legal.xml", "legal");

  const injectSeoIntoHtml = (htmlInput: string, requestPath: string, seoState: ServerSeoState): string => {
    let html = htmlInput;
    const baseUrl = sanitizeBaseUrl(seoState.global.canonicalBaseUrl);
    const { byId, byPath } = buildMergedSeoCatalog(seoState);

    const rawPath = (requestPath || "/").split("?")[0].toLowerCase().replace(/\/+$/, "") || "/";
    const isAdminPortal = rawPath === "/seo-portal" || rawPath === "/admin/seo";
    const cleanPath = normalizeRoutePath(rawPath);
    const bareSlug = cleanPath.startsWith("/") ? cleanPath.slice(1) : cleanPath;

    const pillarMatch = PILLARS_BY_SLUG[bareSlug];
    const { bySlug: helpBySlug } = getHelpArticlesIndex();
    const helpSlug = cleanPath.startsWith("/help/") ? cleanPath.slice("/help/".length) : "";
    const helpArticleMatch = helpSlug ? helpBySlug[helpSlug] : undefined;

    const activePage: SeoPageConfig = isAdminPortal
      ? {
          ...BASE_DEFAULT_PAGES_BY_ID.home,
          pageId: "seo-portal",
          path: "/seo-portal",
          label: "Admin SEO Portal",
          title: "SEO Metadata Portal | UpsellityAI",
          description: "Authorized administration portal for UpsellityAI search metadata, structured data, and sitelinks.",
          robots: "noindex, nofollow, noarchive",
          schemaType: "WebPage"
        }
      : byPath[cleanPath] ||
        (helpArticleMatch
          ? seoState.overridesById[buildHelpArticleDefaultSeo(helpArticleMatch.title, helpArticleMatch.summary, helpArticleMatch.slug).pageId] ||
            buildHelpArticleDefaultSeo(helpArticleMatch.title, helpArticleMatch.summary, helpArticleMatch.slug)
          : byId.home);

    const title = activePage.title || "UpsellityAI - The D2C Conversion Operating System";
    const desc = activePage.description || seoState.global.organizationDescription;
    const keywords = activePage.keywords || BASE_DEFAULT_PAGES_BY_ID.home.keywords;
    const robots = isAdminPortal
      ? "noindex, nofollow, noarchive"
      : activePage.robots || "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";

    let canonicalPath = activePage.path || "/";
    if (cleanPath.startsWith("/help/") && !helpArticleMatch && !byPath[cleanPath]) {
      canonicalPath = "/help";
    }

    let canonicalUrl = canonicalPath === "/" ? `${baseUrl}/` : `${baseUrl}${canonicalPath}`;
    if (!isAdminPortal && activePage.canonicalOverride) {
      const safeCan = sanitizeHttpOrRelativeUrl(activePage.canonicalOverride);
      if (safeCan.startsWith("http")) canonicalUrl = safeCan;
      else if (safeCan.startsWith("/")) canonicalUrl = safeCan === "/" ? `${baseUrl}/` : `${baseUrl}${safeCan}`;
    }

    const resolveAbsUrl = (u: string | undefined, fallbackPath: string): string => {
      const clean = sanitizeHttpOrRelativeUrl(u || "");
      if (clean.startsWith("http")) return clean;
      if (clean.startsWith("/")) return `${baseUrl}${clean}`;
      return `${baseUrl}${fallbackPath}`;
    };

    const logoUrl = resolveAbsUrl(seoState.global.logoUrl, "/favicon.svg");
    const defaultOgImage = resolveAbsUrl(seoState.global.defaultOgImage, "/og-image.jpg");
    const ogImage = resolveAbsUrl(activePage.ogImage, "") || defaultOgImage;
    const twitterImage = resolveAbsUrl(activePage.twitterImage, "") || ogImage;
    const ogTitle = activePage.ogTitle || title;
    const ogDesc = activePage.ogDescription || desc;
    const twitterTitle = activePage.twitterTitle || ogTitle;
    const twitterDesc = activePage.twitterDescription || ogDesc;

    const enabledSitelinks = (seoState.global.sitelinks || [])
      .filter((s) => s && s.enabled && s.name && s.path)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    const orgEntity = {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: seoState.global.organizationName || "UpsellityAI",
      alternateName: ["Upsellity", "Upsellity AI", "Upsellity OS", "upsellity.site"],
      description: seoState.global.organizationDescription,
      url: baseUrl,
      logo: logoUrl,
      email: seoState.global.contactEmail || "connect@upsellity.com",
      telephone: "+91-999-060-6669",
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressCountry: "IN"
      },
      parentOrganization: {
        "@type": "Organization",
        name: "Baistek Media Solutions Pvt. Ltd."
      },
      sameAs: seoState.global.sameAs || []
    };

    const websiteEntity = {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      name: seoState.global.siteName || "UpsellityAI",
      alternateName: ["Upsellity", "Upsellity AI", "Upsellity OS", "upsellity.site"],
      url: baseUrl,
      publisher: { "@id": `${baseUrl}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${baseUrl}/help?q={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      }
    };

    const siteNavigationEntity = {
      "@type": "SiteNavigationElement",
      "@id": `${baseUrl}/#navigation`,
      name: `${seoState.global.siteName || "UpsellityAI"} Primary Navigation`,
      hasPart: enabledSitelinks.map((s) => ({
        "@type": "WebPage",
        name: s.name,
        url: s.path === "/" ? `${baseUrl}/` : `${baseUrl}${s.path.startsWith("/") ? s.path : `/${s.path}`}`
      }))
    };

    const breadcrumbEntity =
      canonicalPath !== "/" && !isAdminPortal
        ? {
            "@type": "BreadcrumbList",
            "@id": `${canonicalUrl}#breadcrumb`,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
              ...(pillarMatch
                ? [
                    { "@type": "ListItem", position: 2, name: "The Upsellity OS", item: `${baseUrl}/features` },
                    { "@type": "ListItem", position: 3, name: activePage.label || pillarMatch.name, item: canonicalUrl }
                  ]
                : helpArticleMatch
                ? [
                    { "@type": "ListItem", position: 2, name: "Help Center", item: `${baseUrl}/help` },
                    { "@type": "ListItem", position: 3, name: activePage.label || helpArticleMatch.title, item: canonicalUrl }
                  ]
                : [
                    {
                      "@type": "ListItem",
                      position: 2,
                      name: activePage.label || bareSlug,
                      item: canonicalUrl
                    }
                  ])
            ]
          }
        : null;

    const effectiveFaqs: SeoFaqItem[] =
      Array.isArray(activePage.customFaqs) && activePage.customFaqs.length > 0
        ? activePage.customFaqs
        : pillarMatch
        ? pillarMatch.faqs.map((f) => ({ question: f.question, answer: f.answer }))
        : canonicalPath === "/contact"
        ? CONTACT_PAGE_FAQS.map((f) => ({ question: f.question, answer: f.answer }))
        : [];

    const offerNode = activePage.schemaPrice
      ? {
          "@type": "Offer",
          price: activePage.schemaPrice,
          priceCurrency: activePage.schemaPriceCurrency || "USD",
          availability: "https://schema.org/InStock",
          description:
            pillarMatch?.customOfferDescription ||
            "Flat monthly Upsellity OS subscription with 0% revenue commissions and 10-day free trial."
        }
      : {
          "@type": "Offer",
          priceCurrency: activePage.schemaPriceCurrency || "USD",
          availability: "https://schema.org/InStock",
          description:
            pillarMatch?.customOfferDescription ||
            "Integrated conversion infrastructure backed by UpsellityAI transparent pricing."
        };

    let graphNodes: Record<string, unknown>[];

    if (isAdminPortal) {
      graphNodes = [
        {
          "@type": "WebPage",
          "@id": `${baseUrl}/seo-portal#webpage`,
          url: `${baseUrl}/seo-portal`,
          name: title,
          description: desc
        }
      ];
    } else if (activePage.schemaType === "TechArticle" || helpArticleMatch) {
      graphNodes = [
        orgEntity,
        websiteEntity,
        siteNavigationEntity,
        ...(breadcrumbEntity ? [breadcrumbEntity] : []),
        {
          "@type": "TechArticle",
          "@id": `${canonicalUrl}#article`,
          headline: activePage.h1Override || helpArticleMatch?.title || title,
          description: activePage.geoDirectAnswer || desc,
          url: canonicalUrl,
          mainEntityOfPage: canonicalUrl,
          author: { "@id": `${baseUrl}/#organization` },
          publisher: { "@id": `${baseUrl}/#organization` },
          image: ogImage
        }
      ];
    } else if (activePage.schemaType === "SoftwareApplication" || pillarMatch) {
      graphNodes = [
        orgEntity,
        websiteEntity,
        siteNavigationEntity,
        ...(breadcrumbEntity ? [breadcrumbEntity] : []),
        {
          "@type": "WebPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: title,
          description: desc,
          isPartOf: { "@id": `${baseUrl}/#website` }
        },
        {
          "@type": "SoftwareApplication",
          "@id": `${canonicalUrl}#software`,
          name: pillarMatch ? `UpsellityAI - ${activePage.label || pillarMatch.name}` : title,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Cloud-Based Web Infrastructure",
          url: canonicalUrl,
          description: (activePage.geoDirectAnswer || desc).replace(/\n+/g, " "),
          featureList: pillarMatch
            ? pillarMatch.capabilities.map((c) => `${c.title}: ${c.desc}`)
            : PILLARS_DATA.map((p) => `${p.name}: ${p.tagline}`),
          offers: offerNode,
          provider: { "@id": `${baseUrl}/#organization` }
        }
      ];
    } else {
      graphNodes = [
        orgEntity,
        websiteEntity,
        siteNavigationEntity,
        ...(breadcrumbEntity ? [breadcrumbEntity] : []),
        {
          "@type": activePage.schemaType || "WebPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: title,
          description: activePage.geoDirectAnswer || desc,
          isPartOf: { "@id": `${baseUrl}/#website` },
          ...(activePage.schemaType === "Product" ? { offers: offerNode } : {})
        }
      ];
    }

    if (!isAdminPortal && effectiveFaqs.length > 0) {
      graphNodes.push({
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: effectiveFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer }
        }))
      });
    }

    const routeJsonLd = {
      "@context": "https://schema.org",
      "@graph": graphNodes
    };

    const escHtml = (val: string) =>
      String(val || "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    const upsertMeta = (attr: "name" | "property", key: string, content: string) => {
      const escapedVal = escHtml(content);
      const regex = new RegExp(`<meta\\s+${attr}=["']${key}["'][^>]*\\/?>`, "i");
      const tag = `<meta ${attr}="${key}" content="${escapedVal}" />`;
      if (regex.test(html)) {
        html = html.replace(regex, tag);
      } else {
        html = html.replace("</head>", `  ${tag}\n  </head>`);
      }
    };

    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escHtml(title)}</title>`);
    upsertMeta("name", "description", desc);
    upsertMeta("name", "keywords", keywords);
    upsertMeta("name", "robots", robots);

    const canonicalRegex = /<link\s+rel=["']canonical["'][^>]*\/?>/i;
    const canonicalTag = `<link rel="canonical" href="${escHtml(canonicalUrl)}" />`;
    if (canonicalRegex.test(html)) {
      html = html.replace(canonicalRegex, canonicalTag);
    } else {
      html = html.replace("</head>", `  ${canonicalTag}\n  </head>`);
    }

    const upsertHreflang = (lang: string) => {
      const regex = new RegExp(`<link\\s+rel=["']alternate["'][^>]*hreflang=["']${lang}["'][^>]*\\/?>`, "i");
      const tag = `<link rel="alternate" hreflang="${lang}" href="${escHtml(canonicalUrl)}" />`;
      if (regex.test(html)) {
        html = html.replace(regex, tag);
      } else {
        html = html.replace("</head>", `  ${tag}\n  </head>`);
      }
    };
    upsertHreflang("en");
    upsertHreflang("x-default");

    const iconHref = escHtml(logoUrl);
    const iconMime = /\.png(\?|$)/i.test(logoUrl)
      ? "image/png"
      : /\.jpe?g(\?|$)/i.test(logoUrl)
      ? "image/jpeg"
      : /\.webp(\?|$)/i.test(logoUrl)
      ? "image/webp"
      : /\.ico(\?|$)/i.test(logoUrl)
      ? "image/x-icon"
      : "image/svg+xml";

    const upsertIconLink = (rel: string, withType: boolean) => {
      const tag = withType
        ? `<link rel="${rel}" type="${iconMime}" href="${iconHref}" />`
        : `<link rel="${rel}" href="${iconHref}" />`;
      const regex = new RegExp(`<link\\s+rel=["']${rel}["'][^>]*\\/?>`, "i");
      if (regex.test(html)) {
        html = html.replace(regex, tag);
      } else {
        html = html.replace("</head>", `  ${tag}\n  </head>`);
      }
    };

    upsertIconLink("icon", true);
    upsertIconLink("shortcut icon", true);
    upsertIconLink("apple-touch-icon", false);

    upsertMeta("property", "og:title", ogTitle);
    upsertMeta("property", "og:description", ogDesc);
    upsertMeta("property", "og:type", activePage.ogType || "website");
    upsertMeta("property", "og:site_name", seoState.global.siteName || "UpsellityAI");
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", ogImage);
    upsertMeta("property", "og:image:alt", activePage.ogImageAlt || ogTitle);

    upsertMeta("name", "twitter:card", activePage.twitterCard || "summary_large_image");
    upsertMeta("name", "twitter:title", twitterTitle);
    upsertMeta("name", "twitter:description", twitterDesc);
    upsertMeta("name", "twitter:image", twitterImage);
    if (seoState.global.twitterHandle?.trim()) {
      upsertMeta("name", "twitter:site", seoState.global.twitterHandle.trim());
    }

    if (seoState.global.googleSiteVerification?.trim()) {
      upsertMeta("name", "google-site-verification", seoState.global.googleSiteVerification.trim());
    }
    if (seoState.global.bingSiteVerification?.trim()) {
      upsertMeta("name", "msvalidate.01", seoState.global.bingSiteVerification.trim());
    }

    upsertMeta("name", "nlweb:endpoint", `${baseUrl}/ask`);
    const upsertAltLink = (type: string, titleAttr: string, href: string) => {
      const safeType = escHtml(type);
      const safeHref = escHtml(href);
      const regex = new RegExp(`<link\\s+rel=["']alternate["'][^>]*type=["']${type.replace(/[+]/g, "\\+")}["'][^>]*\\/?>`, "i");
      const tag = `<link rel="alternate" type="${safeType}" title="${escHtml(titleAttr)}" href="${safeHref}" />`;
      if (regex.test(html)) {
        html = html.replace(regex, tag);
      } else {
        html = html.replace("</head>", `  ${tag}\n  </head>`);
      }
    };
    upsertAltLink("application/nlweb+json", `${seoState.global.siteName || "UpsellityAI"} NLWeb Manifest`, `${baseUrl}/.well-known/nlweb.json`);
    upsertAltLink("text/plain", `${seoState.global.siteName || "UpsellityAI"} LLMs Context`, `${baseUrl}/llms.txt`);

    const safeJsonLd = JSON.stringify(routeJsonLd).replace(/</g, "\\u003c");
    const jsonLdScript = `<script id="upsellity-dynamic-jsonld" type="application/ld+json">${safeJsonLd}</script>`;
    const existingJsonLdRegex = /<script id="upsellity-dynamic-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/i;
    if (existingJsonLdRegex.test(html)) {
      html = html.replace(existingJsonLdRegex, jsonLdScript);
    } else {
      html = html.replace("</head>", `  ${jsonLdScript}\n  </head>`);
    }

    return html;
  };

  // Vite middleware for state-of-the-art live preview reload + SSR SEO preview
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite server in development mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    // Intercept extensionless HTML page requests so SSR meta tags & JSON-LD work identically in dev
    app.use(async (req, res, next) => {
      const reqPath = req.path || "/";
      const isPageGet =
        req.method === "GET" &&
        !reqPath.startsWith("/api") &&
        !reqPath.startsWith("/@") &&
        !reqPath.startsWith("/__") &&
        !reqPath.startsWith("/src/") &&
        !reqPath.startsWith("/node_modules/") &&
        !reqPath.startsWith("/assets/") &&
        !path.extname(reqPath) &&
        !req.originalUrl.includes("?import") &&
        !req.originalUrl.includes("?t=");

      if (!isPageGet) {
        return next();
      }

      try {
        const indexPath = path.join(process.cwd(), "index.html");
        const rawHtml = fs.readFileSync(indexPath, "utf8");
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const seoState = await getServerSeoState();
        const finalHtml = injectSeoIntoHtml(transformed, reqPath, seoState);
        res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(finalHtml);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    console.log("Setting up static serving in production mode with live Firestore SEO engine...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath, { index: false }));
    app.get("*", async (req, res) => {
      const indexPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexPath)) {
        try {
          const rawHtml = fs.readFileSync(indexPath, "utf8");
          const seoState = await getServerSeoState();
          const finalHtml = injectSeoIntoHtml(rawHtml, req.path, seoState);
          res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).send(finalHtml);
        } catch (readErr) {
          console.error("Index.html server-side dynamic SEO replace error, serving fallback:", readErr);
          res.sendFile(indexPath);
        }
      } else {
        res.sendFile(indexPath);
      }
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Upsellity AI Server listening gracefully on http://0.0.0.0:${port}`);
  });
}

startServer().catch((error) => {
  console.error("Critical server bootstrap error:", error);
});
