# Contact Logbook: setup (about 15 minutes)

1. **Google Cloud:** create a project, enable the *Google Sheets API*, create a *Service account*, then add a JSON key and download it.
2. **Google Sheet:** create a sheet with a tab named `log`. Put this header in A1:N1:
   `id date name phone call msg voice note info u d cres tags cb`
   Share the sheet (Editor) with the service account's email. Keep it private.
3. **GitHub:** create a private repo and upload `index.html`, `package.json` and the `api/` folder.
4. **Vercel:** import the repo and add these Environment Variables, then Deploy:
   - `GOOGLE_SERVICE_ACCOUNT_JSON`: paste the whole key file
   - `SHEET_ID`: the long ID in the sheet's URL
   - `APP_PASSWORD`: a team password you choose
5. Open the Vercel URL. Enter the team password once per device.
