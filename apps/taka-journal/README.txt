Taka Journal - personal expense journal

HOW TO USE
1. Unzip this folder anywhere (Desktop, USB, etc) and double-click index.html, OR upload ALL files
   (including the lib folder) to GitHub Pages and open the link on your phone.
2. Optional: turn on accounts and cloud sync (free). See SETUP-CLOUD.txt.
3. On a phone you can use "Add to Home screen" in the browser menu to install it like an app.

UPDATING
When you upload a new version to GitHub, wait about a minute, then reload the page once.
If you still see the old design, close the tab and open the link again (or clear the site data once).

RECEIPT PHOTOS
Add a photo to any entry (camera or gallery). Tap the entry, then "View receipt" to see, save or make a PDF.
Reports > Download: Receipts only gives one PDF with all receipts of a day, week, month or range.

YOUR DATA
Without an account: saved in this browser on this device. With an account: saved automatically
to your account and synced to all your devices. Download a backup now and then from Profile.

LAYOUT
On a phone: a floating bottom bar with a big + button in the middle. On a laptop or tablet: a left sidebar and a wide dashboard.
Export (PDF or JPG) is the button at the top right of each page. Filters are inside the small filter button next to the search box.

COPYRIGHT
© 2026 Sirajul Islam - siraj.shaon@gmail.com. All rights reserved. See LICENSE.txt.

FILES: index.html, style.css, app.js, firebase-config.js, manifest.json, LICENSE.txt, sw.js, icon-192.png,
icon-512.png, lib/ (PDF, JPG tools and the font). Keep all of them together.


v26 — Loans
Lent and borrowed money now lives on its own Loans page (Home strip, Settings > Loans, desktop sidebar, and the "Loan" tab in the entry form). It is never counted as spending or income. Balance includes loan money going out/coming back. Old entries can be moved with "Move to Loans".


v27 — Investments and statements
Investments (FDR, DPS, shares, business) have their own page with profit received, add more and withdraw. They never count as spending or income; Balance includes the money moving in and out. Downloads (PDF/JPG) are now A4 statements headed "টাকা জার্নাল" with account details, report type, period and clean tables.


v28 — Names, budget link, profile, theme, CSV
Entries now have an optional Name/purpose (people or places, with suggestions and a page per name) plus a Description. The Investment budget category follows the Investments section. Profile holds email, mobile, address and occupation, shown on statements. Sign out is on the profile card; the cloud sheet has Sync now. A light/dark switch sits in the sidebar and the mobile header, and the accent adapts to each mode. Every Export menu now has CSV as well as PDF and JPG.


v29 — Monthly budgets
Each month has its own budget. A budget carries over to the next month; changing it in one month affects only that month and future months, never past ones. "Many" entries have the optional Name field, and the name is shown with the other details instead of as the headline.


v30 — Sync fix
Editing an entry that has a Name or purpose is now detected and synced to other devices (before, the old version could come back).

v31 — Photo adjust (move/zoom), select many entries to edit or delete, backup reminder.
v32 — Bangla/English switch, text size.
v33 — Choose home cards, three new cards, optional PIN lock.
v34 — Recurring entries; removed unused old code.

NOTES FOR FUTURE EDITS
- New code goes before the "S=load();fixBud();rebuildHM();" line in app.js. Bump ?v=N (index.html, sw.js) and cache tj-vN.
- New visible text needs a Bangla line (BN list). Check style.css before naming a class. Never change firebase-config.js.
- Receipt photos already sync (Firestore users/{uid}/receipts). Settings sync covers categories, budgets and recurring (S.rec).
- Test in a real browser; test sync with two browsers and a fake Firestore.
Pending: none from the agreed list.
