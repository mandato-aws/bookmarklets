# AWS Console Bookmarklets Changelog
This is the changelog for the AWS console-bookmarklets project. Version changes should be added to this document. 
Each release starts with a H2 (two hash tags) with the Version number. The top most H2 is the latest version. 
Developers would scroll to the bottom of the document to see the very first version.

All notable changes to this project will be documented in this file.

Each version H2 section should start with the version number in hard brackets followed by a dash then the release date in European format, *YYYY-MM-DD*. Proceeding the release date there may be a description of what changed followed by a list of the changes.
Each list item started with a minus (-) character. Tabs may be used to indent the lists.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres (somewhat) to [Semantic Versioning](VERSIONING.md).

## [Unreleased]
- GitHub New Release bookmarklet now stops with an alert, without publishing, when the tag picker, tag field or title field cannot be found
- `scripts/build.js` no longer mistakes a division after `++` or `--` for a regular expression
- Fixed the "Bookmarklets" typo in the S3 Downloader readme breadcrumb

## [1.1.0] - 2026-11-29
GitHub New Release Bookmarklet added

- Added the GitHub New Release bookmarklet in `github/new-release/` with readme. It has only been tested by hand and matches the tag picker by visible text, so it may need selector updates if GitHub changes its markup
- Added `scripts/build.js` which writes a one-line `javascript:` version next to each `*.src.js` file
- Moved `s3-downloader/` to `aws/s3-downloader/` and left a stub readme at the old path
- Updated the root readme with a table of all bookmarklets

## [1.0.1] - 2025-03-06
S3 Download Bookmarklet updated

- Updated bookmarklet to start with a confirm message
- Updated link to Angelo's blog post documenting the S3 Downloader Bookmarklet

## [1.0] - 2025-03-06
S3 Download Bookmarklet

- Created project on GitHub
- Created folder structure, changelog and readme for the root of the project
- Created the S3 Downloader Bookmarklet and accompanying readme.
