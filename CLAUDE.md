# CLAUDE.md

Browser bookmarklets, grouped by the site they target (`aws/`, `github/`). See [README.md](README.md) for the list.

## Layout

- `aws/s3-downloader/` - AWS S3 console downloader. Hand-written `bookmarklet.js`, no `*.src.js`, so the build script skips it.
- `github/new-release/` - GitHub New release helper. `release.src.js` is the source, `release.bookmarklet.js` is generated.
- `s3-downloader/README.md` - stub pointing at the new location. Keep it.
- `scripts/build.js` - shared build script.

## Building

```
node scripts/build.js
```

For every `*.src.js` it strips comments, joins the lines and writes `<name>.bookmarklet.js` next to it, prefixed with `javascript:`. Because lines are joined, source statements must end with semicolons. Never edit `*.bookmarklet.js` by hand. After changing a source, rebuild and re-paste the code block into that bookmarklet's README.

## Conventions

- Each bookmarklet folder has a README with how it works, the bookmarklet code and installation steps.
- Add new bookmarklets to the table in the root README.
- Every change gets an entry in [CHANGELOG.md](CHANGELOG.md), following the format described at the top of that file (newest version first, `## [x.y.z] - YYYY-MM-DD`, `-` list items). See the Changelog section below for when entries are added and released.
- The GitHub bookmarklet has only been tested by hand on the live page and matches elements by visible text, so note possible selector breakage when GitHub's markup changes.

## Pull request reviews

Whenever a pull request is opened against this repo in a Claude Code session, subscribe to its PR activity (subscribe_pr_activity) so review comments and CI results aren't missed. If a code review is requested as part of the creation of the PR, ask GitHub Copilot for a code review of the PR (request_copilot_review). Prefer Copilot's lite model if one can be chosen. The tool has no model option, so it uses the model set in the repo's or organization's Copilot settings; do not claim a specific model was used.

When a reviewer including GitHub Copilot leaves comments on a PR, do not push fixes for them automatically. Instead, list each comment in the conversation - what it flagged and the specific change it suggests - along with a recommended option (apply as-is, apply with a modification, or skip and why), and wait for the user to decide before pushing anything.

When you fix something a reviewer or review bot flagged (once the user has approved the fix), reply on that review thread saying what you changed and in which commit, then mark the thread resolved (resolve_review_thread).

## Changelog

- Record every notable change in `CHANGELOG.md` in the same commit as the change.
- While working on a new version, add entries under `## [Unreleased]` (replace the `TBD` placeholder
  when adding the first entry).
- When a pull request is created, release the unreleased entries: add a new version heading
  `## [x.y.z] - YYYY-MM-DD` above the previous version, move the entries under it, and reset
  `## [Unreleased]` to `TBD`.
- Increment the 3rd number of the version for each PR, unless told to increment the 1st or 2nd number
