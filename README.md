# Contact Logbook: free setup (no Google Cloud, no card)

## A. Google Sheet + Apps Script (recommended, free)
1. **Sheet:** create a Google Sheet. Rename the first tab to `log`. Put this header in A1:N1:
   `id date name phone call msg voice note info u d cres tags cb`
2. **Script:** in the sheet open Extensions > Apps Script. Paste all of `apps-script/Code.gs`, replacing what is there.
3. **Password:** Project Settings (gear) > Script properties > Add property: name `APP_PASSWORD`, value = a long password you choose.
4. **Deploy:** Deploy > New deployment > type *Web app*. Execute as: **Me**. Who has access: **Anyone**. Deploy, approve the permissions, copy the Web app URL.
5. **Connect the page:** open `index.html`, find `var SCRIPT_URL='',` and paste the URL between the quotes.
6. **Host:** push `index.html` to your GitHub repo. Vercel redeploys it (static, free).
7. Open the site and enter the password once per device.

If you change Code.gs later: Deploy > Manage deployments > Edit > New version.

## B. Vercel + Google Cloud service account (only if you prefer it)
Leave `SCRIPT_URL` empty and use `api/log.js` with the env vars `GOOGLE_SERVICE_ACCOUNT_JSON`, `SHEET_ID`, `APP_PASSWORD`.
