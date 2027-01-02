# Reps website

Public website for **Reps: Train & Track**, served by GitHub Pages at https://reps-fitnes.github.io/Reps/

| Page | Purpose |
| --- | --- |
| `index.html` | Home page and App Store link |
| `privacy.html` | Privacy policy (linked from the App Store listing and the app) |
| `support.html` | Support and FAQs (App Store support URL) |
| `account.html` | Account deletion and data help |
| `connect.html` | How to connect an AI app |
| `oauth/consent.html` | Sign-in and permission page for connected AI apps (live; change its script with care) |

All styles are in `styles.css`. `script.js` runs the set logger, colour picker, copy buttons and contents list. App screenshots are in `assets/app/` (720 px wide WebP); replace a file with the same name to update it.

When the privacy policy changes, update the revision date at the top of `privacy.html` and the in-app copy in the iOS project (`PrivacyPolicy.swift`).

When `styles.css` or `script.js` changes, raise the `?v=` number in every page so visitors don’t get an old copy.
