## Test copies

- Do not capture the screen from a temporary copy of BloodTab. macOS shows a screen recording popup for each new copy.
- Turn off capture in test copies: in `start_page` (`src/mac/previews.blood`), set `let allowed = false`.
- For preview tests, use only `build/BloodTab.app` in this repo.
- Do not show a second BloodTab icon in the menu bar. Before you start a test copy, set `hideMenuBarIcon` to true for its bundle ID with `defaults write`. If a test must show the icon, ask first.
