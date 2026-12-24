# Firebase setup — Rent & Room Tools

This integration targets the existing Firebase project **nexora-79c9e** and its Realtime Database. All new data is isolated under the `rentRoomTools/` root so it does not reuse or overwrite Nexora's application data paths.

## 1. Confirm the database exists

In Firebase Console, open project `nexora-79c9e` → Build → Realtime Database. If no database exists, create one. The configured URL is `https://nexora-79c9e-default-rtdb.firebaseio.com`; verify that Firebase Console shows the same URL.

## 2. Enable administrator sign-in

Open Authentication → Sign-in method → enable **Email/Password**. Add the owner/admin account from Authentication → Users → Add user. Do not add a public sign-up form to the website.

## 3. Merge the database rules safely

Open Realtime Database → Rules. Merge the `rentRoomTools` child from `database.rules.json` into the existing root `rules` object. **Do not replace Nexora's existing rules with this snippet.** Keep all existing Nexora rules and data paths intact.

Important: Firebase rules are additive down the tree. If an existing parent/root rule grants broad read or write access, a narrower child rule cannot revoke that grant. Review existing ancestor rules and ensure they do not grant public writes before relying on the admin-only write protection below.

## 4. Approve the administrator

After creating the user, copy its **UID** from Authentication → Users. In Realtime Database → Data, add this record under `rentRoomTools`:

```json
{
  "rentRoomTools": {
    "admins": {
      "PASTE_ADMIN_UID_HERE": true
    }
  }
}
```

Use the actual UID as the key. This allowlist entry must be created by the project owner in Firebase Console; an ordinary signed-in user cannot grant themselves admin access.

## 5. First publish

Open `/admin.html`, sign in with the approved account, review the 15 illustrative city rates, and choose **Save all rates**. The public homepage reads `rentRoomTools/cityRates` from Realtime Database on load. If the database is not yet configured or reachable, the existing built-in rates remain as a graceful fallback.

## Security notes

- The Firebase web API key is a public client identifier, not an admin secret. Access is controlled by Firebase Authentication and Realtime Database Security Rules.
- Never put a service-account JSON file or Admin SDK private key in this static website or GitHub repository.
- Do not loosen the `rentRoomTools/admins` or `rentRoomTools/cityRates` write rules to public access.
- The rent figures are planning assumptions, not verified live market data. Record sources and review dates before presenting them as current market estimates.
