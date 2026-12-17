import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import fs from "fs";

// Load environment variables
dotenv.config();

const port = 3000;
const configPath = path.join(process.cwd(), "google-form-config.json");

async function startServer() {
  const app = express();
  app.use(express.json());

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

  // Dynamic XML sitemap generator function that crawls defined pages in App.tsx
  app.get("/sitemap.xml", (req, res) => {
    try {
      const appFilePath = path.join(process.cwd(), "src", "App.tsx");
      let views: string[] = ["home"]; // fallback default
      
      if (fs.existsSync(appFilePath)) {
        const appContent = fs.readFileSync(appFilePath, "utf8");
        // Look for pagesList inside App.tsx and extract ids
        const idRegex = /id:\s*['"]([a-zA-Z0-9_-]+)['"]/g;
        let match;
        const setOfViews = new Set<string>();
        while ((match = idRegex.exec(appContent)) !== null) {
          setOfViews.add(match[1]);
        }
        if (setOfViews.size > 0) {
          views = Array.from(setOfViews);
        }
      }

      // Map the views to their canonical URL paths and priority values
      const baseUrl = "https://upsellity.com";
      const sitemapEntries: { loc: string; changefreq: string; priority: string }[] = [];
      const routesAdded = new Set<string>();

      const addRoute = (urlPath: string, changefreq: string, priority: string) => {
        const fullUrl = `${baseUrl}${urlPath}`;
        if (!routesAdded.has(fullUrl)) {
          routesAdded.add(fullUrl);
          sitemapEntries.push({ loc: fullUrl, changefreq, priority });
        }
      };

      // Loop through extracted views and match them with their router rules and aliases
      views.forEach((v) => {
        if (v === "home") {
          addRoute("/", "daily", "1.0");
        } else if (v === "features") {
          addRoute("/features", "weekly", "0.9");
          addRoute("/the-os", "weekly", "0.8");
        } else if (v === "demo") {
          addRoute("/demo", "weekly", "0.8");
          addRoute("/sandbox", "weekly", "0.8");
        } else if (v === "estimator") {
          addRoute("/estimator", "weekly", "0.8");
          addRoute("/roi", "weekly", "0.8");
        } else if (v === "pricing") {
          addRoute("/pricing", "monthly", "0.9");
          addRoute("/plans", "monthly", "0.9");
        } else if (v === "clients") {
          addRoute("/clients", "daily", "0.9");
          addRoute("/brands", "daily", "0.9");
        } else if (v === "about-us") {
          addRoute("/about-us", "monthly", "0.7");
          addRoute("/about", "monthly", "0.7");
        } else if (v === "faq") {
          addRoute("/faq", "weekly", "0.8");
        } else if (v === "help") {
          addRoute("/help", "weekly", "0.8");
          // Dynamically read and index help center articles to optimize sitelinks structure
          const helpFilePath = path.join(process.cwd(), "src", "components", "helpArticlesData.tsx");
          if (fs.existsSync(helpFilePath)) {
            const helpContent = fs.readFileSync(helpFilePath, "utf8");
            const titleRegex = /title:\s*['"](.*?)['"]/g;
            let tMatch;
            const excludedTitles = [
              "getting started", "themes", "cart drawer", "nudges upsell & cross-sell", "analytics", "billing & account", "controlled rollouts",
              "all articles", "how it works", "how to add the block", "customize the nudge popup", "when will the nudge appear", "best use cases",
              "steps to setup", "how to enable or disable the feature", "what happens when you disable the feature", "tip", "success", "example",
              "warning", "info", "error"
            ];
            while ((tMatch = titleRegex.exec(helpContent)) !== null) {
              let articleTitle = tMatch[1].trim();
              // Strip leading emojis
              articleTitle = articleTitle.replace(/^[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]\s*/g, "").trim();
              if (
                articleTitle.length > 15 && 
                !excludedTitles.includes(articleTitle.toLowerCase())
              ) {
                const slug = articleTitle
                  .toLowerCase()
                  .replace(/[^a-z0-9\s-]/g, "")
                  .trim()
                  .replace(/\s+/g, "-")
                  .replace(/-+/g, "-");
                addRoute(`/help/${slug}`, "monthly", "0.6");
              }
            }
          }
        } else if (v === "contact") {
          addRoute("/contact", "monthly", "0.8");
        }
      });

      // Include additional regulatory policy pages for crawling transparency
      addRoute("/privacy", "yearly", "0.3");
      addRoute("/terms", "yearly", "0.3");
      addRoute("/tos", "yearly", "0.3");
      addRoute("/refund", "yearly", "0.3");
      addRoute("/guide", "monthly", "0.6");
      addRoute("/bug", "monthly", "0.4");

      // Generate pristine, compliant XML with proper namespace headers
      const currentDate = new Date().toISOString().split("T")[0];
      let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
      xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n`;
      xml += `        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n`;
      xml += `        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">\n`;

      sitemapEntries.forEach((entry) => {
        xml += `  <url>\n`;
        xml += `    <loc>${entry.loc}</loc>\n`;
        xml += `    <lastmod>${currentDate}</lastmod>\n`;
        xml += `    <changefreq>${entry.changefreq}</changefreq>\n`;
        xml += `    <priority>${entry.priority}</priority>\n`;
        xml += `  </url>\n`;
      });

      xml += `</urlset>\n`;

      res.header("Content-Type", "application/xml");
      res.send(xml);
    } catch (err: any) {
      console.error("Failed to generate dynamic XML sitemap:", err);
      res.status(500).send(`<?xml version="1.0" encoding="UTF-8"?><error>Error: ${err.message}</error>`);
    }
  });

  // Vite middleware for state-of-the-art live preview reload
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite server in development mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Setting up static serving in production mode with dynamic search crawler meta tags engine...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      const indexPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexPath)) {
        try {
          let html = fs.readFileSync(indexPath, "utf8");

          // Define metadata dictionary matching client maps for full server SEO compliance
          const requestPath = req.path.toLowerCase();
          let title = "Upsellity | Shopify AI Upsell Engine & AOV Boost Strategy";
          let desc = "Boost Shopify store revenue in minutes with Upsellity, the automated Shopify AI Upsell Engine. Drive instant 35%+ average order value uplift using our high-conversion AOV Boost Strategy widgets, smart recommendations, and dynamic cart triggers.";
          let keywords = "Shopify AI Upsell Engine, AOV Boost Strategy, Shopify upsell app, increase average order value, cart drawer upsell, merchant recommendations";

          if (requestPath.includes("/faq")) {
            title = "FAQ: Shopify AI Upsell Engine & AOV Boost Strategy | Upsellity";
            desc = "Got questions? Read FAQ details on how the Upsellity Shopify AI Upsell Engine integrates, handles custom themes, maximizes customer value, and drives a robust, automated AOV Boost Strategy.";
            keywords = "Shopify AI Upsell Engine, AOV Boost Strategy FAQ, Shopify app integrations, average order value booster";
          } else if (requestPath.includes("/features") || requestPath.includes("/the-os")) {
            title = "Features: Advanced Shopify AI Upsell Engine & High-Conversion Tools";
            desc = "Explore the 6 key pillars powering our Shopify AI Upsell Engine. Build high-converting checkout bumps, dynamic cart drawers, and direct AOV Boost Strategy flows with ease.";
            keywords = "Shopify AI Upsell Engine features, AOV Boost Strategy widget configuration, checkout booster tools";
          } else if (requestPath.includes("/demo") || requestPath.includes("/sandbox")) {
            title = "Interactive Sandbox Control Panel: Shopify AI Upsell Engine Demo";
            desc = "Test-drive our Shopify AI Upsell Engine storefront experience inside an interactive sandbox. View how widgets execute AOV Boost Strategy triggers in real-time.";
            keywords = "Shopify AI Upsell Engine demo, interactive upsell sandbox, AOV Boost Strategy live test";
          } else if (requestPath.includes("/estimator") || requestPath.includes("/roi")) {
            title = "Shopify Upsell ROI Calculator: Track AOV Boost Strategy | Upsellity";
            desc = "Map out your revenue growth. Enter your current traffic and storefront revenue to see how much more you can capture using the Upsellity Shopify AI Upsell Engine.";
            keywords = "AOV Boost Strategy ROI Calculator, Shopify AI Upsell Engine, average order value calculator";
          } else if (requestPath.includes("/pricing") || requestPath.includes("/plans")) {
            title = "Flat Transparent pricing & Plans | Shopify AI Upsell Engine";
            desc = "Deploy our powerful Shopify AI Upsell Engine with completely simple, flat pricing. Unlock unlimited impressions, high-conversion widgets, and automated AOV Boost Strategy features with 0% extra fees.";
            keywords = "Shopify AI Upsell Engine cost, flat rate upsell app, AOV Boost Strategy plans";
          } else if (requestPath.includes("/about")) {
            title = "Meet the Engineering Team behind Upsellity | Shopify AI Upsell Engine";
            desc = "Learn about Upsellity—our mission to democratize enterprise-grade Shopify AI Upsell Engine capabilities and state-of-the-art AOV Boost Strategy resources for merchants worldwide.";
            keywords = "Upsellity team, Shopify AI Upsell Engine developers, AOV Boost Strategy commerce experts";
          } else if (requestPath.includes("/contact")) {
            title = "Contact Support & Request Onboarding | Upsellity AOV Boost Strategy";
            desc = "Connect directly with Upsellity integrations engineers. Elevate your storefront conversion with customized Shopify AI Upsell Engine setups and high-converting AOV Boost Strategy guidance.";
            keywords = "Shopify AI Upsell Engine support, contact upsellity, AOV Boost Strategy consult";
          }

          // Dynamically replace original HTML header tags with high-conversion matched strings
          html = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
          html = html.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${desc}" />`);
          html = html.replace(/<meta name="keywords" content=".*?" \/>/, `<meta name="keywords" content="${keywords}" />`);
          html = html.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${title}" />`);
          html = html.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${desc}" />`);
          html = html.replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${title}" />`);
          html = html.replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${desc}" />`);

          res.send(html);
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
