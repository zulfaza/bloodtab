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
6. For window previews, open **Settings… → Permissions** in BloodTab. Click **Allow…** next to **Show previews** (**Show previews and titles** in releases up to 0.6.2). Turn on **BloodTab**. If it is missing, add **BloodTab** from **Applications** with **+**. Restart BloodTab if macOS asks. In releases up to 0.4.1, turn on **BloodTab** in **System Settings → Privacy & Security → Screen & System Audio Recording**.

BloodTab must control all apps. If macOS asks, select **Override System Protections**, not **Choose Apps**.

Without Screen & System Audio Recording access, the grid shows app icons. Keep only the copy in **Applications**. Releases up to 0.3.0 use a different signature, so macOS asks for permissions again when you update from them.

## Use

- Tap Command-Tab to switch to the previous window.
- Hold Command and press Tab to show the grid. Press Tab again to move forward. Release Command to switch to the selected window.
- Press Command-\` to switch windows of the active app.

To change shortcuts, filters, and appearance, open BloodTab again, or click the drops icon in the menu bar and open **Settings…**. To remove the icon, turn on **Hide menu bar icon** in **General**. See [all shortcuts and settings](CONTRIBUTING.md#shortcuts).

## Benchmarks

| | BloodTab | AltTab 11.12.0 | DockDoor 1.42.8b2 |
| --- | --- | --- | --- |
| App size | 0.8 MiB | 12 MiB | 40 MiB |
| Peak memory | 21 MiB | 72 MiB | 75 MiB |
| Idle CPU | 0.0% | 0.1% | 0.4% |
| Time to open | 113 ms | 126 ms | 190 ms |
| CPU time for each use | 20 ms | 32 ms | 90 ms |

<details>
<summary>Test conditions</summary>

BloodTab waits 100 ms before it opens. AltTab also waits 100 ms by default. With this delay set to 0, AltTab opened in 25 ms.

These results are from one Mac (Apple M4, macOS 27.3.1, 29 December 2026). AltTab and DockDoor values are the middle of two medians from two runs in opposite app order. BloodTab values for time to open and CPU time are the middle of three medians from separate later runs on the same day with BloodTab only. They are for a build from just before 0.5.0, without the daily update check.

The BloodTab value for peak memory is for release 0.6.2 on the same Mac (31 December 2026), before Settings is opened. After you open Settings, BloodTab uses 55 to 65 MiB until it restarts.

The AltTab and DockDoor values for CPU time are the middle of two medians. BloodTab and AltTab did not run at the same time. In an earlier test with all three apps open, both used 33 ms, because AltTab reads the accessibility data of BloodTab. The DockDoor values are from the runs with all three apps.

To run the benchmark, see [Measure](CONTRIBUTING.md#measure).

</details>

## Inspiration

These two projects inspired BloodTab:

| | Project | Author |
| --- | --- | --- |
| <img src="web/public/credits/alttab.png" alt="AltTab icon" width="48"> | [AltTab](https://github.com/lwouis/alt-tab-macos) | lwouis |
| <img src="web/public/credits/dockdoor.png" alt="DockDoor icon" width="48"> | [DockDoor](https://github.com/ejbills/DockDoor) | ejbills |

## Contribute

To build, measure, or release BloodTab, see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

BloodTab uses the [MIT License](LICENSE).
