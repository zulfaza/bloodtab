## Test copies

- Do not capture the screen from a temporary copy of BloodTab. macOS shows a screen recording popup for each new copy.
- Turn off capture in test copies: in `start_page` (`src/mac/previews.blood`), set `let allowed = false`.
- For preview tests, use only `build/BloodTab.app` in this repo.
