# BloodTab

BloodTab switches windows on the current macOS desktop. It runs on Apple silicon.

## Run

Open **BloodTab** from Applications or Spotlight. On first use, enable **BloodTab** in System Settings → Privacy & Security → Accessibility. BloodTab waits for access and then enables the shortcuts.

Click **⌥⇥** in the menu bar to check the status or select **Quit BloodTab**. To start BloodTab at login, add it in System Settings → General → Login Items & Extensions.

| Keys | Action |
| --- | --- |
| Tap Option-Tab | Switch to the previous window. |
| Hold Option and press Tab | Show the list after 80 ms. Press Tab again to select the next window. |
| Shift-Option-Tab | Select the previous item. |
| Release Option | Bring the selected window to the front. |
| Escape while you hold Option | Cancel the selection. |

BloodTab reads the front-to-back window order once per switch. It includes normal windows of regular apps on the current desktop. It excludes hidden and minimized windows. When macOS hides a title, the list shows the app name and window number.

BloodTab uses the private macOS function `_AXUIElementGetWindow` to match a window to its Accessibility object. A macOS update can change this function. An app that does not support Accessibility can reject a switch.

## Build

Use [Blood 0.0.26 for macOS arm64](https://github.com/anomalyco/blood/releases/tag/v0.0.26) and the Xcode command line tools. Put the Blood compiler on your PATH.

```sh
blood check
blood lint
./build-app.sh
```

Quit BloodTab. Drag `build/BloodTab.app` to Applications. The build uses an ad hoc signature. After an update, macOS can ask for Accessibility access again.

## Measure

Run `/Applications/BloodTab.app/Contents/MacOS/BloodTab --check` to measure the mean time for 100 window scans after one warm-up scan.

Run `/Applications/BloodTab.app/Contents/MacOS/BloodTab --next` to switch once. It measures the time from the focus request until macOS lists the selected window first. It stops the check after 500 ms. This measurement excludes keyboard input and display refresh.
