<p align="center">
  <img src="ios/PCMNotes/PCMNotes/Assets.xcassets/AppIcon.appiconset/AppIcon.png" alt="PCM Notes" width="96" height="96" />
</p>

<h1 align="center">PCM Notes</h1>

**91 chapters · 2,173 handwritten pages** for JEE and NEET revision. Read a chapter in your browser or install the free iPhone and iPad app to keep the entire archive offline. No account required.

[Read online](https://pcm-notes.apoorvdarshan.com/) · [Get the iOS app](https://apps.apple.com/us/app/pcm-notes-jee-neet/id6792598227) · [Open Vectors (9 pages)](https://pcm-notes.apoorvdarshan.com/gallery?subject=physics&chapter=1.Vectors)

## Choose a subject

| Chapter index | Chapters | Pages | Exam coverage |
|---|---:|---:|---|
| [Physics](https://pcm-notes.apoorvdarshan.com/physics) | 23 | 539 | JEE and NEET |
| [Chemistry](https://pcm-notes.apoorvdarshan.com/chemistry) | 37 | 993 | JEE and NEET |
| [Mathematics](https://pcm-notes.apoorvdarshan.com/mathematics) | 31 | 641 | JEE Main and Advanced |

Search within a subject by chapter title or number. For example, enter **Kinematics** or **3** in Physics to find the 19-page chapter. Biology is outside this collection.

<p align="center">
  <img src="assets/og-image.png" alt="PCM Notes handwritten Physics, Chemistry and Mathematics revision" width="900" />
</p>

## Reading offline on iPhone and iPad

All 91 chapter PDFs come with the app. Open a chapter from the list, pinch to zoom, drag the page slider or use the previous and next buttons. You can share the PDF directly from the reader.

- **Pick up where you left off.** The app remembers your page in each chapter. Tap resume in the subject index to return to it.
- **Use a wider screen.** On iPad and the iPhone Duo inner display, browse the chapter sidebar alongside your notes or switch from continuous single pages to two-page spreads. Compact screens show one page and preserve your spread preference.
- **Choose your appearance.** The ruled notebook interface follows the system theme or stays in Light or Dark mode. The five tabs are Physics, Chemistry, Maths, Support and About.

[View the iPhone reader](store/metadata/screenshots/ios/6.7/04-offline-reader.png) · [View the iPad reader](store/metadata/screenshots/ios/12.9/04-offline-reader.png) · [View the Duo chapter sidebar](store/metadata/screenshots/ios/iphone-duo/02-chapters.png)

All notes and reader features are free. The Support tab offers four optional, repeatable tips. There is no subscription or paywall.

## Built with

- **SwiftUI** — adaptive iPhone and iPad interface.
- **PDFKit** — local PDF rendering, zoom, paging, and two-page spreads.
- **AppKit + PDFKit build tool** — converts the tracked handwritten JPEG archive into 91 chapter PDFs during an Xcode build.
- **UserDefaults / AppStorage** — local progress, layout, and appearance preferences.
- **StoreKit + RevenueCat** — four optional, repeatable tips processed by Apple and recorded by RevenueCat, with no subscription or unlocked entitlement.
- **Swift Testing + XCTest UI Tests** — catalog, bundled-PDF, reader, search and tip-jar unit tests, plus iPhone and iPad UI journeys, run in GitHub Actions.
- **HTML, CSS, and JavaScript** — responsive public notebook and browser reader.
- **Cloudflare Workers static assets** — production website delivery.

RevenueCat Purchases is the only third-party iOS runtime dependency. It wraps StoreKit for the optional tip flow and records purchase history using an anonymous RevenueCat App User ID.

## Build and run

Use a full checkout with the handwritten JPEG pages for both builds.

### iOS app (Swift 5, iOS 17.6+)

1. Open `ios/PCMNotes/PCMNotes.xcodeproj` in Xcode.
2. Select the **PCMNotes** scheme.
3. Choose an iPhone or iPad running **iOS 17.6+**.
4. Build and run.

The first build compiles the offline-notes generator and converts the 2,173 source images into 91 chapter PDFs. Later builds reuse the generated cache unless source pages change.

### Shared chapter catalog

`catalog.json` is the single source for chapter numbers, titles, folder names and page counts. Both the native app and website consume it. The website build and offline-PDF generator reject a catalog that differs from the source page files. After editing notes, update the [catalog](catalog.json), run `npm run check:catalog` to compare it with the files, then run `npm run test:catalog` to exercise the validator.

### Website

From the repository root, install the locked dependencies and build the static site in `dist/`:

```sh
npm ci
npm run build
```

To publish to Cloudflare Workers, `npm run deploy` rebuilds the site and deploys it using an authenticated Wrangler session.

### Tests

```sh
bash scripts/test-ios.sh
```

Runs the unit tests and UI tests on task-owned iPhone and iPad simulators (see
[`docs/ios-testing.md`](docs/ios-testing.md)). The **iOS tests** workflow runs the
same script on demand and before release uploads. Debug builds treat compiler warnings as errors.

Replay the local fuzz tests with `python3 -m unittest discover -s fuzz -p 'test_*.py'`.

### Releases

<details>
<summary>Maintainers: release tags, upload controls and Xcode Cloud warning</summary>

GitHub Actions builds, signs and uploads the App Store binary and creates the GitHub
Release ([`ios-release.yml`](.github/workflows/ios-release.yml)). A release tag is
`v` + the project's `MARKETING_VERSION`, exactly: bump the version to `1.0.1`, then
push `v1.0.1`.

```sh
git tag -a v1.0.1 -m "PCM Notes 1.0.1"
git push origin v1.0.1
```

Release automation uses the SHA-pinned shared `apoorvdarshan/store-release` workflows, configured by [`store/store-release.toml`](store/store-release.toml). Build upload, listing, What's New, screenshots, creative assets, review submission and public release each have a separate repository switch. See [`store/README.md`](store/README.md) for the current defaults and controls. A manual run validates signing and export without uploading anything.

Xcode Cloud no longer builds this app (its workflow and product were removed on
2026-10-14); do not re-create an Xcode Cloud workflow, or a tag would build and
upload twice.

</details>

## Links and support

- **App Store:** [Download PCM Notes for iPhone and iPad](https://apps.apple.com/us/app/pcm-notes-jee-neet/id6792598227)
- **Website:** [pcm-notes.apoorvdarshan.com](https://pcm-notes.apoorvdarshan.com/)
- **Privacy Policy:** [pcm-notes.apoorvdarshan.com/privacy.html](https://pcm-notes.apoorvdarshan.com/privacy.html)
- **Terms of Use:** [pcm-notes.apoorvdarshan.com/terms.html](https://pcm-notes.apoorvdarshan.com/terms.html)
- **Email support:** [ad13dtu@gmail.com](mailto:ad13dtu@gmail.com?subject=PCM%20Notes%20Support)
- **X:** [@apoorvdarshan](https://x.com/apoorvdarshan)
- **Instagram:** [@apoorvxi](https://www.instagram.com/apoorvxi/)

Ko-fi support and product links are available from the website. The iOS app separately offers four optional, repeatable tips processed by Apple through StoreKit and recorded by RevenueCat; tipping never unlocks notes or reader features.

## Privacy

The iOS app has no account system, advertising, cross-app tracking, or profiling. It never sends reading activity to PCM Notes. Chapter PDFs are bundled locally, and only the last-read page, selected iPad reader layout, and System/Light/Dark preference are stored on the device.

If a user chooses one of the four optional tips, Apple processes the transaction and RevenueCat receives purchase history plus an anonymous App User ID for receipt validation, app functionality, and aggregate purchase analytics. Neither PCM Notes nor RevenueCat receives payment-card details, and no content or feature is tied to a tip.

App Store privacy label: **Purchases → Purchase History**, used for **App Functionality** and **Analytics**, **not linked to identity**, and **not used for tracking**.

## Contributing

Bug reports, corrections to the notes, feature ideas and pull requests are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md). For a [correction](https://github.com/apoorvdarshan/pcm-notes/issues/new?template=bug_report.yml), include the subject, chapter, page number and a description of the mistake. Please leave replacement scans out of the report.

Report security vulnerabilities privately as described in [SECURITY.md](SECURITY.md).

## License

The source code (the iOS app, website, scripts and tooling) is open source under the [MIT License](LICENSE).

The handwritten notes, the chapter PDFs made from them, the app icon and other images, and the PCM Notes name and branding are **not** covered by the MIT License: they remain © 2026 Apoorv Darshan, all rights reserved. See [NOTICE.md](NOTICE.md) for exactly what each covers.

---

<p align="center"><sub>Made with ☕, paper, and a lot of revision.</sub></p>
