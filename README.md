# BloodTab

BloodTab is a free window switcher for macOS 15 or later on Apple silicon. It shows previews of the windows on your current desktop, including minimized and hidden windows.

![The BloodTab grid with seven window previews and one app with no windows. The Packing list window is selected.](web/public/preview.png)

The apps and windows in this image are invented. Try the demo at [bloodtab.makarima.dev](https://bloodtab.makarima.dev).

## Install

1. Download the zip file from the [latest GitHub release](https://github.com/zulfaza/bloodtab/releases/latest).
2. Open the zip file. Move **BloodTab.app** to **Applications**.
3. Open **BloodTab** from **Applications**.
4. If macOS blocks the first launch, open **System Settings → Privacy & Security**. Click **Open Anyway**. Release builds have a self-signed certificate and no Apple notarization.
5. When BloodTab asks for permission, click **Open Settings**. Turn on **BloodTab** in the pane that opens (on macOS 27.3, **System & App Protection Override**). If it is missing, add **BloodTab** from **Applications** with **+**.
6. For window previews, open **Settings… → Permissions** in BloodTab. Click **Allow…** next to **Show previews and titles**. Turn on **BloodTab**. If it is missing, add **BloodTab** from **Applications** with **+**. Restart BloodTab if macOS asks. In releases up to 0.4.1, turn on **BloodTab** in **System Settings → Privacy & Security → Screen & System Audio Recording**.

Without Screen & System Audio Recording access, the grid shows app icons. Keep only the copy in **Applications**. Releases up to 0.3.0 use a different signature, so macOS asks for permissions again when you update from them.

## Shortcuts

Default shortcuts are below. You can change them in Settings.

| Keys | Action |
| --- | --- |
| Tap Command-Tab | Switch to the previous window. |
| Hold Command, press Tab | Show the grid after 100 ms. Press or hold Tab to move forward. |
| Shift-Command-Tab | Select the previous item. |
| Command-\` | Switch windows of the active app (needs two or more windows). Hold Command to show the grid. Add Shift to go back. |
| Arrow keys (hold Command) | Move left, right, up, or down in the grid. |
| W, M, H, Q (hold Command) | Close window, minimize window, hide app, or quit app (not Finder). |
| Return or click a tile | Switch to the selected item immediately. |
| Release Command | Switch to the selected item. |
| Escape (hold Command) | Cancel. |

The grid lists visible windows first, minimized and hidden windows next, and apps without windows last. Select a minimized or hidden window to restore it. Select an app to open it.

## Settings

Click the drops icon in the menu bar to check the status, open **Settings…**, or quit BloodTab. BloodTab saves each change immediately.

| Section | Controls |
| --- | --- |
| General | Launch at login, updates, GitHub, feedback, quit |
| Shortcuts | Switch windows, switch in active app, previous item |
| Filters | Hide apps, hide windows by title |
| Appearance | Background, theme, preview size, grid, tiles, selection, tile labels |
| Permissions | Switch windows, show previews and titles |

- **Shortcuts**: Click a shortcut. Press Command, Option, or Control with one key (no Shift). Command-Tab replaces the macOS app switcher while BloodTab runs. Shortcuts do not work in password fields because macOS hides those keys.
- **Filters**: Title filters match part of a title (case-insensitive) and require Screen & System Audio Recording permission. Hidden apps still appear when you use the active-app shortcut.
- **Updates**: **Check for Updates** downloads and installs the newest [GitHub release](https://github.com/zulfaza/bloodtab/releases), then opens BloodTab again. It installs only an app with the same signing certificate, so it does not work in a copy that you build with a different certificate. BloodTab also checks once a day. By default, click **Update to Version** in the menu bar menu to install a new version. Turn on **Install updates automatically** in **General** to let BloodTab install new versions at the daily check and restart.
- **GitHub**: In **General**, click **View Repository** to see the source code. Click **New Issue…** to give feedback or report a bug on GitHub.

## Build

Install [Blood 0.0.27 for macOS arm64](https://github.com/anomalyco/blood/releases/tag/v0.0.27) and the Xcode command line tools. Put `blood` on your `PATH`.

Configure your personal Apple Development certificate once per checkout:

1. Run `security find-identity -v -p codesigning`.
2. Copy the 40-character certificate fingerprint.
3. Replace `FINGERPRINT` and run:

```sh
git config --local bloodtab.signingIdentity FINGERPRINT
```

Check, lint, and build the app:

```sh
blood check
blood lint
./scripts/build-app.sh
```

Quit BloodTab. Move `build/BloodTab.app` to **Applications**. Use the same signing certificate for later updates to keep your macOS permissions.

## Website

The site in `web/public` is static and has no build step. Run this command in `web` to preview it at `http://localhost:8000`:

```sh
python3 -m http.server --bind 127.0.0.1 --directory public
```

The `Website` workflow checks pull requests that change `web`. Pushes to `main` deploy to `bloodtab.makarima.dev` with the [Cloudflare CLI](https://developers.cloudflare.com/cf/). The workflow requires the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

If you change `domains` in `web/cloudflare.config.ts`, run `cf deploy public` in `web` manually. The workflow token can update only the `bloodtab` Worker.

## Release

Push a `vMAJOR.MINOR.PATCH` tag to publish a GitHub release:

```sh
git tag -m "BloodTab 0.1.0" v0.1.0
git push origin v0.1.0
```

The `Release` workflow checks and builds the app on macOS 26. It sets the app version from the tag and uploads a zip file with its SHA-256 checksum.

The workflow signs each release with the self-signed `BloodTab Release` certificate from the repository secrets `SIGNING_P12_BASE64` and `SIGNING_P12_PASSWORD`. Keep a backup of this certificate and use it for all releases. macOS and BloodTab use it to recognize an update.

To make the same build locally, import the certificate into your keychain and run `./scripts/build-app.sh --release v0.1.0`.

## Measure

- `/Applications/BloodTab.app/Contents/MacOS/BloodTab --check` measures the mean time for 100 window scans after one warm-up scan.
- `/Applications/BloodTab.app/Contents/MacOS/BloodTab --next` switches once and measures the time until macOS lists the target window first (500 ms limit; excludes input and display refresh).

To compare BloodTab, AltTab, and DockDoor:

1. Open all three apps from **Applications**. Close other copies.
2. Set BloodTab to Option-Tab, DockDoor to Command-Tab, and AltTab to Control-Tab.
3. Grant your terminal Accessibility access.
4. Run `swift scripts/benchmark.swift`. Do not use the keyboard or mouse for about 45 seconds. To measure one app, add its name: `swift scripts/benchmark.swift BloodTab`.

The script measures app size and 5 seconds of idle CPU for each main process. It then runs 10 trials to measure peak memory, time to open, and CPU time. Repeat the run if it reports a miss.

These results are from one Mac (Apple M4, macOS 27.3.1, 29 December 2026). AltTab and DockDoor values are the middle of two medians from two runs in opposite app order. BloodTab values are the middle of three medians from separate later runs on the same day with BloodTab only. They are for a build from just before 0.5.0, without the daily update check.

The AltTab and DockDoor values for CPU time are the middle of two medians. BloodTab and AltTab did not run at the same time. In an earlier test with all three apps open, both used 33 ms, because AltTab reads the accessibility data of BloodTab. The DockDoor values are from the runs with all three apps.

| | BloodTab | AltTab 11.12.0 | DockDoor 1.42.8b2 |
| --- | --- | --- | --- |
| App size | 0.8 MiB | 12 MiB | 40 MiB |
| Peak memory | 48 MiB | 72 MiB | 75 MiB |
| Idle CPU | 0.0% | 0.1% | 0.4% |
| Time to open | 113 ms | 126 ms | 190 ms |
| CPU time for each use | 20 ms | 32 ms | 90 ms |

BloodTab waits 100 ms before it opens. AltTab also waits 100 ms by default. With this delay set to 0, AltTab opened in 25 ms.

## Inspiration

| | Project | Author |
| --- | --- | --- |
| <img src="web/public/credits/alttab.png" alt="AltTab icon" width="48"> | [AltTab](https://github.com/lwouis/alt-tab-macos) | lwouis |
| <img src="web/public/credits/dockdoor.png" alt="DockDoor icon" width="48"> | [DockDoor](https://github.com/ejbills/DockDoor) | ejbills |

The icons belong to their projects.

## License

BloodTab uses the [MIT License](LICENSE). It does not include the [AltTab and DockDoor icons](web/public/credits/NOTICE.txt) or the [website fonts](web/public/fonts). They keep their own licenses.
