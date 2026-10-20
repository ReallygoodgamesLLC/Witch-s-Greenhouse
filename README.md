# Witch's Greenhouse: iPhone & iPad app via Codemagic (no Mac needed)

Codemagic builds the app on its own Macs in the cloud and uploads it to TestFlight for you. This folder has everything it needs:

- `www/`: the game itself
- `capacitor.config.json`: the app's name and ID
- `codemagic.yaml`: the build recipe Codemagic follows
- `resources/icon.png`: the app icon (1024×1024; swap in your own if you like)

## What you need

1. **An Apple Developer account**: $99/year at developer.apple.com/programs.
2. **A free GitHub account**: github.com. Codemagic reads your project from there.
3. **A free Codemagic account**: codemagic.io (sign up with GitHub). The free plan includes 500 build minutes a month on Mac; one build takes about 10–15 minutes.

## Step 1: Your app ID

Your app ID is `com.reallygoodgame.witchsgreenhouse`. It's already filled in, in `capacitor.config.json` and `codemagic.yaml`. Use exactly this ID with Apple in Step 2.

## Step 2: Register the ID and create the app with Apple

1. At developer.apple.com, go to **Certificates, IDs & Profiles**, then **Identifiers**, then **+**, then **App IDs**, then **App**. Description: Witch's Greenhouse. Bundle ID: *Explicit*, `com.reallygoodgame.witchsgreenhouse`. Then Continue and Register.
2. At appstoreconnect.apple.com, go to **Apps**, then **+**, then **New App**. Platform: iOS. Name: Witch's Greenhouse. Bundle ID: pick yours. SKU: anything (e.g. `witchsgreenhouse01`).
3. Open the new app, then **App Information**. The app's Apple ID (6824743747) is already filled in, in `codemagic.yaml`.

## Step 3: Make an App Store Connect API key

This lets Codemagic sign the app and upload it for you.

1. At appstoreconnect.apple.com, go to **Users and Access**, then **Integrations**, then **App Store Connect API**, then **Team Keys**, then **+**.
2. Name: Codemagic. Access: **App Manager**. Then Generate.
3. Download the `.p8` file (you can only download it once). Note the **Key ID** and the **Issuer ID** shown on that page.

## Step 4: Put the project on GitHub

1. On github.com, click **New repository**. Name it `witchs-greenhouse`, make it **Private**, and create it.
2. Click **uploading an existing file** and drag in everything from this folder: `www`, `resources`, `capacitor.config.json`, `codemagic.yaml`, `package.json`, `README.md` and `.gitignore`. Then **Commit changes**.

   Tip: if your Mac hides `.gitignore`, press Cmd+Shift+. in Finder to show hidden files. It's optional anyway.

## Step 5: Connect everything in Codemagic

1. Sign in at codemagic.io with GitHub, then **Add application**. Choose GitHub and your `witchs-greenhouse` repository. Project type: **Other** (it will use `codemagic.yaml`).
2. **Add the API key:** go to **Team settings** (your profile), then **Team integrations**, then **Developer Portal**, then **Manage keys**, then **Add key**.
   - Name: `Witch Greenhouse API key`. This must match the name in `codemagic.yaml`.
   - Issuer ID and Key ID from Step 3.
   - Upload the `.p8` file.
3. **Set up signing:** go to **Team settings**, then **codemagic.yaml settings**, then **Code signing identities**.
   - **iOS certificates** tab: **Generate certificate**. Choose your API key, type *Apple Distribution*, give it a reference name, and Codemagic creates it. Download the backup `.p12` it offers and keep it somewhere safe.
   - **iOS provisioning profiles** tab: **Fetch profiles**, choose your API key, and fetch the *App Store* profile for your bundle ID. If none appears, create one at developer.apple.com: **Profiles**, then **+**, then **App Store Connect**, then your App ID and the certificate Codemagic made. Then fetch again.

## Step 6: Build

In Codemagic, open your app and click **Start new build**. Choose the `main` branch and the **iOS to TestFlight** workflow, then **Start**.

About 10–15 minutes later the build uploads to TestFlight. Apple then processes it for another 10–30 minutes and emails you. Each new upload to GitHub's `main` branch also starts a build automatically.

## Step 7: Invite testers

At appstoreconnect.apple.com, open your app, then the **TestFlight** tab:

- **Internal testers** (up to 100 people on your App Store Connect team): add them under *Internal Testing*. No review is needed.
- **External testers** (anyone, up to 10,000): create a group under *External Testing*, add the build, write a short "What to test" note, and submit for **Beta App Review** (usually about a day). Then invite people by email or turn on a **public link**.

Testers install the free **TestFlight** app, then tap your invite.

## Updating the game later

Replace the files in `www/` on GitHub with the new ones (upload, then commit to `main`). Codemagic builds and sends the new version to TestFlight automatically, and the build number goes up by itself.

## If a build fails

Open the build in Codemagic and look for the step with the red ✕. Common causes:

- **Signing errors:** the bundle ID in `codemagic.yaml`, `capacitor.config.json` and on developer.apple.com doesn't match exactly, or the provisioning profile wasn't fetched (Step 5.3).
- **"Integration not found":** the API key's name in Codemagic doesn't match `app_store_connect:` in `codemagic.yaml`.
- **Build number errors:** check that `APP_STORE_APPLE_ID` is your app's Apple ID number (Step 2.3), not your email.

You can copy the error text and send it to Claude.
