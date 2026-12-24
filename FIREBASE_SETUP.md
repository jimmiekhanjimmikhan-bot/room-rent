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


## Premium admin portal preview (temporary demo only)

Open `/admin.html?demo=1` to preview the redesigned control room without Firebase authentication.

- Demo email: `demo@local.test`
- Demo password: `RoomToolsDemo2026!`

**Important:** This is a public, hardcoded demo credential for interface preview only. Demo mode is deliberately read-only and does not authenticate to Firebase or write database data. Anyone who knows the URL and demo credentials can open the preview. Do not use these credentials for real administration. Remove the demo-mode block before treating the portal as production-ready.

The live admin login remains Firebase Email/Password plus the `rentRoomTools/admins/{uid}` allowlist. Site settings are stored at `rentRoomTools/siteSettings`; the current public frontend does not yet consume every setting, so saving them does not automatically change every public page.

## 6. Enable managed hero/logo uploads and directory items

The admin **Content studio** supports:
- Uploading a homepage hero image and logo to Firebase Storage.
- Saving their public download URLs in `rentRoomTools/branding`.
- Adding and deleting custom directory cards in `rentRoomTools/customTools`. These cards link to an existing page or HTTPS resource; they do not create calculator formulas or pages automatically.

### Realtime Database rules
The `database.rules.json` file includes public read and admin-allowlisted write access for `branding` and `customTools`. Merge these child rules into the existing project rules, preserving all Nexora paths and checking for broad parent grants.

### Storage setup and admin claim
1. Enable Firebase Storage in the Firebase Console and confirm the configured bucket.
2. Deploy the supplied `storage.rules` rules to that bucket.
3. The Storage rules require the Firebase Authentication custom claim `admin: true`. This is intentionally separate from the RTDB UID allowlist: Storage rules cannot read the Realtime Database admin list.
4. Set the custom claim only from a trusted server or Cloud Function using the Firebase Admin SDK, after verifying the owner UID. Never set claims from browser code or expose a service-account key in this repository.
5. Re-authenticate the owner account after the claim is set, then test one small image upload and verify that the homepage displays it.

Example trusted server-side operation (run only in a secured Admin SDK environment after checking the UID):
```js
await getAuth().setCustomUserClaims(OWNER_UID, { admin: true });
```

The Storage upload UI will return a permission error until Storage is enabled, rules are deployed, and the owner account has the custom claim. The demo login never uploads files or writes to Firebase.
