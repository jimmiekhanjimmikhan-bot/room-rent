# Firebase setup — Rent & Room Tools

This integration targets the existing Firebase project **nexora-79c9e** and its Realtime Database. It does not modify the Nexora website or its data paths.

## 1. Confirm the database exists

In Firebase Console, open project `nexora-79c9e` → Build → Realtime Database. If no database exists, create one in the region you choose. The configured URL in this project is `https://nexora-79c9e-default-rtdb.firebaseio.com`; verify that Firebase Console shows the same URL before proceeding.

## 2. Enable administrator sign-in

Open Authentication → Sign-in method → enable **Email/Password**. Add the owner/admin account from Authentication → Users → Add user. Do not add a public sign-up form to the website.

## 3. Deploy database rules

In Realtime Database → Rules, paste the contents of `database.rules.json` and publish. These rules make city rates publicly readable but writable only by approved administrator accounts. Each user's future saved-plan area is restricted to that user's own Firebase UID.

## 4. Approve the administrator

After creating the user, copy its **UID** from Authentication → Users. In Realtime Database → Data, add:

```json
{
  "admins": {
    "PASTE_ADMIN_UID_HERE": true
  }
}
```

Use the actual UID as the key (not the placeholder). This allowlist entry must be created by the project owner in Firebase Console; an ordinary signed-in user cannot grant themselves admin access.

## 5. First publish

Open `/admin.html`, sign in with the approved account, review the 15 illustrative city rates, and choose **Save all rates**. The public homepage reads `cityRates` from Realtime Database on load. If the database is not yet configured or reachable, the existing built-in rates remain as a graceful fallback.

## Security notes

- The Firebase web API key is a public client identifier, not a server secret. Access is controlled by Firebase Authentication and Realtime Database Security Rules.
- Never put a service-account JSON file or Admin SDK private key in this static website or GitHub repository.
- Do not loosen the `admins` or `cityRates` write rules to public access.
- The rent figures are planning assumptions, not verified live market data. Record sources and review dates before presenting them as current market estimates.
