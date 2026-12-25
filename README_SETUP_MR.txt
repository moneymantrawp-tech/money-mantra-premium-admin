MONEY MANTRA PASSPORT — QUESTION BANK + AI GENERATOR

FILES
- index.html: updated Admin Dashboard (Manual Entry, Ready-made Question Bank, AI Question Generator)
- Code.gs: Apps Script backend additions
- netlify/functions/passport.js: secure Netlify-to-Apps-Script proxy
- netlify.toml: Netlify function configuration

IMPORTANT SETUP
1. BACK UP your current Apps Script Code.gs and current Netlify deployment first.
2. Replace Apps Script Code.gs with this supplied Code.gs (the existing member/admin actions are retained).
3. Run setupMMPassport() once from the Apps Script editor and authorize it. This creates the Question_Bank tab if missing and preserves existing data.
4. Apps Script > Project Settings > Script Properties:
   - Keep MM_ADMIN_PASSWORD as your existing admin password.
   - Add OPENAI_API_KEY with your own OpenAI API key. Never put the key in HTML or share it.
5. Deploy > Manage deployments > Edit the existing Web App > select New version > Deploy.
   Keep Execute as: Me and the same access setting as the existing working deployment.
6. In Netlify, deploy this complete folder as the site (not only index.html). Keep the existing environment variable GOOGLE_APPS_SCRIPT_URL set to the Apps Script /exec URL.
7. Test Admin login, Manual Entry, Question Bank, AI generation, and publish. AI generation requires a valid OpenAI API key and API access/billing.

QUESTION BANK
- Generated questions can be saved to the Question_Bank sheet.
- Admin can filter and select up to 10 questions to load into a task.
- AI-generated questions are editable before publishing.

CAUTION
- AI-generated financial education questions should be reviewed for accuracy before publishing.
- Keep your spreadsheet private. Do not share API keys or admin passwords.
- This version stores question explanations with the task questions and in submission review JSON.
