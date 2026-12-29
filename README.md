# BloodTab

BloodTab switches windows on the current macOS desktop. It runs on Apple silicon.

![The BloodTab grid with seven window previews and one app with no windows. The Packing list window is selected.](web/public/preview.png)

The apps and windows in this image are invented. See [bloodtab.makarima.dev](https://bloodtab.makarima.dev) for a demo.

## Run

Open **BloodTab** from Applications or Spotlight. If BloodTab asks for permission, click **Open Settings**. Turn on **BloodTab** in the pane that opens. On macOS 27.3, this pane is **System & App Protection Override**. If BloodTab is missing, click **+** and select BloodTab in Applications. BloodTab enables the shortcuts when you grant access.

If you select **Not Now**, quit and reopen BloodTab to see the prompt again.

Click the drops icon in the menu bar to check the status, open **Settings…** or select **Quit BloodTab**. To start BloodTab at login, select **Settings… → General → Launch at login**.

The table shows the default shortcuts. You can change them in Settings.

| Keys | Action |
| --- | --- |
| Tap Option-Tab | Switch to the previous window. |
| Hold Option and press Tab | Show the grid after 40 ms. Press Tab again to select the next window. Hold Tab to continue through the windows. |
| Shift-Option-Tab | Select the previous item. |
| Option-` | Switch between the windows of the active app. Hold Option to show the grid. Add Shift to go back. |
| Left or Right Arrow while you hold Option | Select the previous or next item. |
| Up or Down Arrow while you hold Option | Select the item in the row above or below. |
| Return while you hold Option | Bring the selected window to the front immediately. |
| Click a tile | Bring that window to the front immediately. |
| W while you hold Option | Close the selected window. |
| M while you hold Option | Minimize the selected window. |
| H while you hold Option | Hide the app of the selected window. |
| Q while you hold Option | Quit the app of the selected item. This does not apply to Finder. |
| Release Option | Bring the selected window to the front. |
| Escape while you hold Option | Cancel the selection. |

W, M, H and Q work after the grid appears. The grid stays open and shows the change. It closes when no visible window remains. M and H do nothing on a window that is already minimized or hidden. If an app asks to save your work, its window stays in the grid. Select it to answer. While the grid is open, other keys that you press with only the modifier keys of the shortcut do nothing.

BloodTab lists visible windows in front-to-back order. Minimized windows and windows of hidden apps come next. Select one to restore it. Its tile shows the last preview, or the app icon if there is none. Apps without a window appear last. Select one to open the app. Each page shows up to two rows. The default is four tiles per row.

## Settings

Click the drops icon → **Settings…** to change the shortcut and the grid. BloodTab saves each change immediately and uses it the next time you open the grid.

| Section | Controls |
| --- | --- |
| General | Launch at login, check for updates, quit |
| Shortcuts | Shortcut that switches windows, shortcut that switches in the active app, key that goes back |
| Filters | Apps to hide, window titles to hide |
| Appearance | Background, theme, preview size, grid, tiles, selection, tile labels |

To change a shortcut, click it and press the new keys. Use Command, Option or Control with one key. You cannot include Shift. You can use Command-Tab. BloodTab then replaces the macOS app switcher while it runs. BloodTab gets the keys before other apps, so do not use a shortcut that you need in another app.

macOS hides the keys from BloodTab while you type in a password field. The shortcut does not work there, and Command-Tab opens the macOS app switcher.

To change the key that goes back, click **Go back** and press a key, with or without Shift. BloodTab uses it together with the modifier keys of each shortcut. The default is Shift with the shortcut. To restore it, press Shift and the main key.

Two shortcuts cannot use the same keys. If your saved keys already use Option-`, **Switch in active app** shows **Not set** until you record a different shortcut. This shortcut does nothing if the active app has fewer than two windows on the current desktop, with minimized windows included.

Use **Filters** to hide items from the grid.

- **Hide apps** lists the hidden apps. Click **+** to select one or more apps. To show an app again, select it and click **−**. The active app shortcut still shows the windows of a hidden app.
- **Hide windows with this text in the title** needs only a part of the title. Press Return after each text. BloodTab ignores the case of letters. It applies to both shortcuts. It needs the Screen & System Audio Recording permission, because macOS hides the titles without it.

**Check for Updates** compares the app version with the latest [GitHub release](https://github.com/zulfaza/bloodtab/releases). If there is a newer version, it opens the release page. BloodTab does not check automatically.

**Appearance** shows a preview of the tiles. It changes while you move a control. It shows two tiles at most, and it makes large tiles smaller to fit. **Shortcuts** also lists the keys that work while the grid is open.

Shortcuts and Appearance have a **Reset to Defaults** button. It resets only that section.

BloodTab makes the tiles smaller if they do not fit on the screen.

## Previews

macOS can ask to "bypass the system private window picker" for each copy of the app. Use only the copy in Applications to reduce these prompts. macOS can ask again from time to time.

To see window previews, open System Settings → Privacy & Security → **Screen & System Audio Recording**. Enable **BloodTab**. If necessary, click **+** and select BloodTab in Applications. Restart BloodTab if macOS asks.

BloodTab requests the selected window first. It keeps up to 16 previews in memory between uses. When the grid opens, BloodTab shows available previews and requests new images for the current page. A preview can show old content until the new image arrives. Quick taps skip capture. When macOS blocks capture, the grid shows app icons. If a title is missing, BloodTab also checks Accessibility and ScreenCaptureKit. It shows **Untitled** if the app supplies no title.

BloodTab uses the private macOS function `_AXUIElementGetWindow` to match a window to its Accessibility object. A macOS update can change this function. An app that does not support Accessibility can reject a switch.

## Project layout

- `src/cli` contains the entry point and command-line options.
- `src/mac` contains the macOS app, window controls, and previews.
- `pkg/objc` contains the local Blood package for callbacks.
- `assets/icons` contains the app icons.
- `scripts` contains the build script.
- `web` contains the website.

## Build

Use [Blood 0.0.26 for macOS arm64](https://github.com/anomalyco/blood/releases/tag/v0.0.26) and the Xcode command line tools. Put the Blood compiler on your PATH.

The local `objc` package adapts the [Blood 0.0.26 block code](https://github.com/anomalyco/blood/blob/v0.0.26/pkg/objc/block.blood) for one-shot callbacks. The compiler rejects the full external package because its class builder requires `std.Unsafe`.

Select your personal Apple Development certificate once per checkout. Run `security find-identity -v -p codesigning`. Copy the 40-character fingerprint of the personal certificate. Replace `FINGERPRINT` below.

```sh
git config --local bloodtab.signingIdentity FINGERPRINT
```

Build the app with the same certificate for each update.

```sh
blood check
blood lint
./scripts/build-app.sh
```

Quit BloodTab. Drag `build/BloodTab.app` to Applications. The first update from an ad hoc build can require new permissions. Keep the same signing identity and bundle identifier for later updates.

## Website

The site in `web/public` is static and has no build step. The styles and the script are in `index.html`, so the page, its styles and its script always come from one version during a deployment. To see it at `http://localhost:8000`, run this command in `web`:

```sh
python3 -m http.server --bind 127.0.0.1 --directory public
```

The `Website` workflow checks each pull request that changes `web`. A push of such a change to `main` publishes the site to `bloodtab.makarima.dev` with the [Cloudflare CLI](https://developers.cloudflare.com/cf/). The workflow needs the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

The token of the workflow can change only the `bloodtab` Worker, not the domain. If you change `domains` in `web/cloudflare.config.ts`, run `cf deploy public` in `web` by hand.

## Release

Push a version tag to publish a release. The tag must have the form `vMAJOR.MINOR.PATCH`.

```sh
git tag -m "BloodTab 0.1.0" v0.1.0
git push origin v0.1.0
```

The `Release` workflow checks and builds the app on macOS 26. It sets the app version from the tag. It then publishes a GitHub release with a zip file and its SHA-256 checksum.

Release builds have an ad hoc signature and no Apple notarization. macOS can block the first launch. To allow it, open System Settings → Privacy & Security and click **Open Anyway**. macOS can ask for the permissions again after each update, because the ad hoc signature changes with each build.

To make the same build locally, run `./scripts/build-app.sh --release v0.1.0`.

## Measure

Run `/Applications/BloodTab.app/Contents/MacOS/BloodTab --check` to measure the mean time for 100 window scans after one warm-up scan.

Run `/Applications/BloodTab.app/Contents/MacOS/BloodTab --next` to switch once. It measures the time from the focus request until macOS lists the selected window first. It stops the check after 500 ms. This measurement excludes keyboard input and display refresh.

### Compare BloodTab with AltTab and DockDoor

Start the three apps from Applications. Set BloodTab to Option-Tab, DockDoor to Command-Tab and AltTab to Control-Tab. Close other copies. Give the terminal Accessibility access.

Run `swift scripts/benchmark.swift`. Do not use the keyboard or mouse for about 45 seconds. The script sends the three shortcuts and uses Escape to cancel each selection. To measure one app, add its name: `swift scripts/benchmark.swift BloodTab`. A different shortcut or an interruption can change the active window.

The script measures allocated app size in KiB and idle CPU use over five seconds. It measures the physical memory footprint and CPU time of each main process. It excludes helpers and WindowServer.

After a warm-up, the script runs ten trials per app. Each trial holds the switcher shortcut for 700 ms and allows 400 ms for cancellation and recovery. CPU time covers the full trial. The script checks window bounds at intervals of at least 4 ms. The first result is the time from Tab to a new window in the macOS window list. The last change is a change in window bounds. Neither value measures when the previews finish drawing. Repeat the run if the script reports a miss.

These results are from one Mac: Apple M4, macOS 27.3.1, 29 December 2026. For AltTab and DockDoor, each time and each CPU value is the middle of two medians, from two runs in opposite app order. For BloodTab, they are the middle of three medians, from later runs on the same day with BloodTab only.

The row for CPU time is newer. It is for the BloodTab version after 0.2.1, which is not released yet. BloodTab 0.2.1 uses 52 ms in the same test. Each value is the middle of two medians. BloodTab and AltTab did not run at the same time. With all three apps open, BloodTab and AltTab both use 33 ms, because AltTab reads the accessibility data of BloodTab and BloodTab must answer. The values for DockDoor are from the runs with all three apps.

| | BloodTab 0.2.1 | AltTab 11.12.0 | DockDoor 1.42.8b2 |
| --- | --- | --- | --- |
| App size | 0.8 MiB | 12 MiB | 40 MiB |
| Peak memory | 50 MiB | 72 MiB | 75 MiB |
| Idle CPU | 0.0% | 0.1% | 0.4% |
| Time to open | 56 ms | 126 ms | 190 ms |
| CPU time for each use | 23 ms | 32 ms | 90 ms |

AltTab waits 100 ms by default before it opens. With this delay set to 0, AltTab opened in 25 ms.

## Inspiration

These projects inspired BloodTab:

| | Project | Author |
| --- | --- | --- |
| <img src="web/public/credits/alttab.png" alt="AltTab icon" width="48"> | [AltTab](https://github.com/lwouis/alt-tab-macos) | lwouis |
| <img src="web/public/credits/dockdoor.png" alt="DockDoor icon" width="48"> | [DockDoor](https://github.com/ejbills/DockDoor) | ejbills |

The icons belong to their projects.

## License

BloodTab uses the [MIT License](LICENSE). It does not include the [AltTab and DockDoor icons](web/public/credits/NOTICE.txt) or the [website fonts](web/public/fonts). They keep their own licenses.
