# Curation maintenance

## Editorial preflight

The advisory workflow runs on new or updated pull requests against main. It compares the README patch and checks for new resource URLs and answers to the editorial template. It does not assess originality, detect AI authorship, assign labels, post comments, close submissions or merge changes. Missing evidence is a prompt for human review, never an automated rejection.

The workflow checks out the base commit and reads the PR's file metadata, so it does not execute code contributed by an untrusted fork. If the patch is unavailable, use a manual review. PRs opened before the policy update should be treated fairly and assessed individually.

## Monthly review

The inventory workflow runs monthly and on demand. It flags entries whose descriptions already indicate possible inactivity, and includes a checklist for reviewing existing entries. The weekly link-check remains the authoritative technical link-health process. Neither workflow removes entries.

When reviewing a resource, consider its relevance, creative or technical contribution, differentiation, functionality, transparency, documentation and enduring historical significance. Record the decision and evidence; refer to the [curation policy](../CURATION_POLICY.md) and [maintainer responses](MAINTAINER_RESPONSES.md).

## Local execution

Run the automated tests with `node --test .github/scripts/curation-preflight.test.mjs`. Generate the monthly inventory with `node .github/scripts/curation-inventory.mjs`.
