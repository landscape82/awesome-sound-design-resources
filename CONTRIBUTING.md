# 🙌 Want to Contribute?

Contributions are welcome! Before proposing a new resource, read our [Editorial & Curation Policy](CURATION_POLICY.md).

## Editorial review

This is an independently curated collection, not an exhaustive directory. Technical validation is necessary but does not guarantee inclusion. We prioritize originality, innovation, authenticity and creative or technical value.

For new resources, explain their distinctive value compared with similar tools, provide evidence (a working demo, documentation, audio examples or source code where applicable), disclose any relevant affiliation and describe material third-party dependencies where relevant. AI-assisted and AI-powered projects are assessed by the same editorial standards as other resources.

Maintain factual, non-promotional descriptions. Maintainers make the final editorial decision and may decline or defer a submission.

## Adding a resource

To add a new tool:

1. Check that it's free or open source (preferred) and actively maintained where applicable (established or historically significant resources may be exceptions) — paid or freemium tools are welcome if they're notable for sound design, but must be marked with 💰 (see the legend at the top of the README)
2. Add it to the appropriate category with a brief description, in alphabetical order within the section (case-insensitive, so `FindKeyBPM` comes before `FLAC`); browser-based tools (🌐) go under the Web-Based Tools subsections
3. Follow the format: `**[Name](link)** 🆓 🖥️ - Description.` — a price marker (🆓 or 💰) is required; add platform markers (🖥️ 🌐 📱) for end-user applications (see the legend at the top of the README)
4. Keep descriptions concise but informative
5. Ensure the tool offers meaningful creative, technical, educational or historical value for sound design, music creation or audio technology
6. Check it isn't a duplicate of an existing entry elsewhere in the list
7. Once merged - feel free to add yourself to this file!

## Linting locally

Before opening a PR, you can run the same checks CI runs:

```bash
npm install
npm run validate    # entry format, price/platform markers, alphabetical order, duplicates, table of contents, issue form sections
npm run lint:md     # markdownlint (including table-of-contents anchors)
npm run export      # print the list as JSON (categories, entries, related lists), used by the website
npm run lint:links  # markdown-link-check
```

`npm run validate` and markdownlint must pass for a PR to be merged. On pull requests, CI also checks every link the PR adds. A weekly scheduled workflow checks all links, files an issue automatically if any are broken, and closes it again once they pass. New entries added on `main` are logged automatically to [CHANGELOG.md](CHANGELOG.md).

If a PR fails these checks, maintainers may push small fixes (such as reordering, moving or renaming an entry) directly to your branch when "Allow edits by maintainers" is enabled, and will leave a comment explaining the change.

## Website

The list is also published as a website on GitHub Pages, generated from `README.md` - there's nothing extra to update when you add an entry. Newly added entries (from [CHANGELOG.md](CHANGELOG.md)) also appear in the site's RSS feed. The social preview image `site/public/og.png` is rendered from `site/og-image.html` (open it in a browser at 1200×630 and take a screenshot to update it). To preview it locally:

```bash
cd site
npm install
npm run dev
```

## 🤝 Contributors

Thanks to all these wonderful people for improving and maintaining this awesome list! 🎧

We follow the [Code of Conduct](CODE_OF_CONDUCT.md) to keep things respectful and inclusive.
