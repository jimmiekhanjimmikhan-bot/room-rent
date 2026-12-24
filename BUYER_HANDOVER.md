# Buyer Handover Checklist

Use this checklist before accepting payment and during the ownership transfer. Never send passwords, private keys or service-account JSON in a public listing or ordinary chat.

## Before listing

- [ ] Confirm the live deployment URL and test it on mobile and desktop.
- [ ] Test all 29 calculator routes and verify formulas/units against trusted references.
- [ ] Test Room Studio save, export and print behaviour.
- [ ] Confirm whether the buyer is acquiring only source code or also a domain, hosting account, Firebase project, social accounts or other assets.
- [ ] Review Unsplash image usage, licensing and attribution requirements.
- [ ] Remove personal accounts, test data, unused API keys and private configuration.
- [ ] Create a clean demo dataset; label illustrative rent rates and estimates clearly.
- [ ] Prepare screenshots and a short screen-recorded walkthrough.
- [ ] Gather verifiable traffic/revenue evidence if any exists. If none exists, disclose that plainly.

## Firebase migration

The repository currently points at a development Firebase project. For a sale, the recommended approach is to move the application to a Firebase project owned by the buyer.

- [ ] Buyer creates a Firebase project and enables Realtime Database, Authentication and Storage as required.
- [ ] Buyer enables Email/Password sign-in and creates their own owner account.
- [ ] Update the Firebase web configuration in the frontend files to the buyer's project.
- [ ] Merge the repository's RTDB rules into the buyer's existing rules; do not overwrite unrelated rules.
- [ ] Add only the buyer's verified owner UID under `rentRoomTools/admins/{uid} = true`.
- [ ] Deploy and test Storage rules.
- [ ] Set the `admin: true` custom claim using a trusted server-side Firebase Admin SDK process. Never create this claim in client-side JavaScript.
- [ ] Test sign-in, allowlist access, city-rate writes, site-settings writes, public branding reads and logo/hero uploads.
- [ ] Revoke the seller's Firebase access after buyer acceptance.

## Deployment transfer

- [ ] Buyer creates or selects their own hosting account.
- [ ] Import the transferred repository and set the production build/output settings.
- [ ] Connect the buyer-owned domain, if included in the deal.
- [ ] Verify HTTPS, redirects, canonical URLs, robots.txt and sitemap.
- [ ] Run a production smoke test after DNS and deployment settle.

## Secure transaction sequence

1. Agree in writing on the exact assets, exclusions, price, support period and transfer sequence.
2. Use a reputable escrow or marketplace transaction flow.
3. Transfer repository ownership or provide a clean archive according to the agreement.
4. Transfer domain and hosting only if explicitly included.
5. Move Firebase to buyer ownership and verify functionality.
6. Transfer other included accounts using their official ownership-transfer flows.
7. Buyer confirms acceptance; escrow releases funds according to the agreed terms.
8. Remove seller access and retain a dated record of the transfer.

## Not included unless separately agreed

- Revenue, paying customers, traffic, email subscribers or ranking guarantees.
- Live property inventory or third-party listing agreements.
- Firebase billing, hosting renewals, domain renewals or paid provider subscriptions.
- Custom calculator development, ongoing maintenance or guaranteed support.
- Private credentials or the seller's personal accounts.
