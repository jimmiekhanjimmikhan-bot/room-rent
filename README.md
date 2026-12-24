# Rent & Room Tools

**A browser-based rental, room-planning and home-improvement toolkit** for renters, landlords, property professionals and homeowners.

Live demo: https://room-rent-plum.vercel.app/  
Source: https://github.com/jimmiekhanjimmikhan-bot/room-rent

## Product positioning

Rent & Room Tools sits at the intersection of **PropTech / rental planning** and **home-improvement utilities**. Its strongest commercial angle is a niche property-planning toolkit that helps people compare indicative rent value, plan rooms, estimate materials and prepare renovation budgets.

It is currently a responsive web application and transferable codebase, **not a proven subscription SaaS business**. There is no claim of recurring revenue, paying customers, traffic, or live property-listing inventory.

## Included product features

- Rent-versus-space comparison for selected Pakistani cities, with administrator-editable illustrative city-rate assumptions.
- 29 built-in calculators and planning utilities covering rent affordability, mortgage estimates, moving costs, room dimensions, paint, wallpaper, tile, flooring, lighting, solar, renovation and furniture sizing.
- Room Studio for local moodboards, furniture planning, material exploration and printable planning outputs.
- Searchable calculator and guide directory.
- Room-by-room editorial library for bathroom, bedroom, kitchen, living room, lighting and furniture topics.
- Local-device saved plans, calculation history and theme preference.\n- Firebase Authentication UI (Google + email/password) and a Room Studio cloud save/restore flow using Firestore; this requires enabling Firestore, Google/email providers, authorized domains and deploying `firestore.rules` in the configured Firebase project before it is live.
- Firebase-backed admin foundation for city-rate assumptions and site settings.
- Content Studio for homepage logo/hero assets and custom directory links, subject to Firebase Storage configuration and admin custom-claim setup.
- Responsive HTML/CSS/JavaScript frontend; calculator use does not require visitor sign-in.

## Technology

- Static HTML, CSS and vanilla JavaScript.
- Firebase modular Web SDK for selected admin/public content features.
- Firebase Authentication (Email/Password) and Realtime Database allowlist design for admin access.
- Firebase Storage for managed branding uploads, subject to the setup steps in `FIREBASE_SETUP.md`.
- Vercel-compatible static deployment.

## Run locally

Open `index.html` in a modern browser, or serve the repository with any static web server. Keep the `assets` directory beside the HTML files.

## Cloud account setup\n\nThe Room Studio cloud account panel is available on `studio.html`. Before production use, enable Google and Email/Password providers in Firebase Authentication, enable Cloud Firestore, add the deployed domain to Authentication authorized domains, and deploy `firestore.rules`. The rules restrict each user to their own `users/{uid}/projects/*` documents. The current web config still points to the existing shared development Firebase project; it has not been migrated to a dedicated Rent & Room project.\n\nCloud sync currently covers the Room Studio plan only; it does not yet sync every calculator history or create a multi-project workspace.\n\n## Admin and Firebase setup

Read [FIREBASE_SETUP.md](FIREBASE_SETUP.md) before enabling live admin functions. The admin portal is at `/admin.html`. Live access requires:
1. Firebase Email/Password Authentication enabled.
2. An owner account created in Firebase Authentication.
3. The owner's UID allowlisted at `rentRoomTools/admins/{uid} = true`.
4. Carefully merged Realtime Database rules.
5. Firebase Storage enabled and the supplied Storage rules deployed.
6. A server-issued `admin: true` custom claim for uploads; never set privileged claims from browser code.

The repository's demo mode is a UI preview only. It must not be presented as a live authenticated admin account or used for real customer data.

## Important limitations and buyer diligence

- No verified revenue, paying customers, traffic, subscriber base, or conversion history is represented in this repository.
- The site does not currently provide live property listings, tenant/landlord accounts, lease management, rent collection, payment processing, customer orders, or a production CRM.
- Custom directory items are links/resources, not a no-code calculator builder. A new calculator requires its own tested page and formula.
- Admin overview does not fabricate visitor analytics. Customer accounts, orders, payments, messaging and audit logs are not connected.
- Firebase project configuration currently references a shared development project. A buyer should migrate to a buyer-owned Firebase project and rotate/restrict keys and access before production use.
- Firebase Storage upload functionality needs the deployment and custom-claim steps above; do not assume it is live until tested.
- City rent rates are illustrative prototype assumptions, not verified current market quotations or live listing data.
- Kitchen and bathroom cost rates are illustrative and must be checked against current local supplier and contractor quotes.
- Calculator outputs are planning estimates, not professional designs, quotations, legal advice or engineering calculations.
- Saved plans and theme preferences use browser local storage on the current device only.
- Editorial images are loaded from Unsplash; commercial licensing/attribution and image availability must be reviewed by the buyer.
- A final custom domain, verified analytics, real mailing-list provider, payment provider and production monitoring are not included as active services.

## Quality checks required before production launch

Test every calculator formula against trusted references, verify Firebase rules and Storage uploads in a buyer-owned project, test admin access and public content updates, check keyboard accessibility and mobile/desktop layouts, review image rights, and run Lighthouse against the deployed site. No browser-level or live Firebase verification is claimed by this README.

## Buyer handover

See [SALE_OVERVIEW.md](SALE_OVERVIEW.md) for the asset summary and [BUYER_HANDOVER.md](BUYER_HANDOVER.md) for a transfer checklist. The buyer should receive the source repository, deployment configuration guidance, design assets present in the repository and documentation. Account ownership, hosting, domain, Firebase, analytics and third-party services must be transferred or recreated explicitly; never transfer private credentials in source code.
