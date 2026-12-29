# BloodTab

BloodTab switches windows on the current macOS desktop. It runs on Apple silicon.

## Run

From the project directory, run the release build.

```sh
./bloodtab --check
./bloodtab
```

If the check shows `Accessibility: false`, open System Settings → Privacy & Security → Accessibility. Enable the terminal app that starts BloodTab. Restart the terminal and run the check again.

| Keys | Action |
| --- | --- |
| Tap Option-Tab | Switch to the previous window. |
| Hold Option and press Tab | Show the list after 80 ms. Press Tab again to select the next window. |
| Shift-Option-Tab | Select the previous item. |
| Release Option | Bring the selected window to the front. |
| Escape while you hold Option | Cancel the selection. |
| Control-C in the terminal | Stop BloodTab. |

BloodTab reads the front-to-back window order once per switch. It includes normal windows of regular apps on the current desktop. It excludes hidden and minimized windows. When macOS hides a title, the list shows the app name and window number.

BloodTab uses the private macOS function `_AXUIElementGetWindow` to match a window to its Accessibility object. A macOS update can change this function. An app that does not support Accessibility can reject a switch.

## Build

Use [Blood 0.0.26 for macOS arm64](https://github.com/anomalyco/blood/releases/tag/v0.0.26) and the Xcode command line tools. Put the Blood compiler on your PATH.

```sh
blood check
blood lint
blood build --release -o bloodtab
```

## Measure

Run `./bloodtab --check` to measure the mean time for 100 window scans after one warm-up scan.

Run `./bloodtab --next` to switch once. It measures the time from the focus request until macOS lists the selected window first. It stops the check after 500 ms. This measurement excludes keyboard input and display refresh.
