MEDICARE - SMART MEDICINE EXPIRY TRACKER

HOW TO RUN
1. Extract the ZIP folder.
2. Open the extracted folder in Visual Studio Code.
3. If Live Server is installed, right-click index.html and choose "Open with Live Server".
   Alternatively, open index.html in a modern browser.
4. Sign in using any valid-looking email and a password of at least 4 characters.
   This is a front-end demo login; it does not authenticate a real account.

FEATURES
- Demo login screen
- Dashboard with medicine and report counts
- Add, view and remove medicines with expiry status
- Add report titles, dates and notes; choose a report file
- Basic symptom safety guide (not a diagnosis or medicine recommender)
- Blue and white interface with a green heart-and-cross logo

IMPORTANT LIMITATIONS
- This is a front-end educational prototype, not a production medical application.
- Demo login is not secure authentication. There is no backend or password protection.
- Medicine and report details are stored in browser localStorage on this device.
  Anyone using the same browser profile may be able to access them.
- Uploaded medical report files are NOT uploaded, encrypted, backed up, or retained.
  Only the selected filename is recorded in the demo.
- Do not store real sensitive medical information in this prototype.
- The symptom guide does not diagnose conditions and deliberately does not recommend
  a specific medicine or dose. A qualified doctor/pharmacist should advise on medicines.
- Expiry status is a reminder only. Always read the package and ask a pharmacist if unsure.

NEXT STEPS FOR A REAL VERSION
Use secure backend authentication, encrypted storage, access controls, consent,
secure report uploads, audit logging, and clinical review of any health-related feature.
