# Maintainer response templates

Use these as a starting point for individual review. Send only after verifying the relevant facts and reviewing the resource. Cite the [Editorial & Curation Policy](../CURATION_POLICY.md) in each response where appropriate.

## General decline

Thank you for taking the time to contribute. After reviewing the submission, I've decided not to include this resource. This is a curated collection rather than an exhaustive directory, and I prioritize originality and meaningful creative or technical value. While your project may be useful in its intended context, it does not sufficiently align with the current editorial direction of the collection. Thank you for understanding and respecting the curation process.

## Insufficient differentiation

Thank you for your submission. AI-powered and traditional tools are both welcome when they demonstrate a distinctive creative or technical contribution. Based on my review, this resource does not sufficiently differentiate itself from comparable offerings to justify inclusion. The decision concerns its fit with the collection, not the use of AI itself. Thank you for understanding.

## Promotional submissions

Thank you for introducing your product. Contributions from creators and developers are welcome, but this repository is not a promotional directory. Inclusion depends on distinctive value to sound designers and the collection's editorial scope. After reviewing the submission, I've decided not to include it. I appreciate your interest.

## Request for clarification

Thank you for sharing this resource. Could you explain how it differs from comparable tools and provide evidence of its distinctive creative or technical contribution, such as documentation, a demo or audio examples? This would help me assess its fit with the collection.

## Revisit later

Thank you for sharing your project. The underlying concept is interesting, but at its current stage I don't think it is ready for inclusion. I would be happy to reconsider it if the project evolves and demonstrates a more distinctive creative workflow or technical contribution.

## Editorial decision challenged

I appreciate your perspective. As outlined in our curation policy, meeting technical contribution requirements does not guarantee inclusion. Decisions are based on the collection's scope, direction and value to the community. After reconsideration, my decision remains unchanged. Thank you for respecting the project's editorial independence.

## Review labels

Use neutral labels to track the editorial workflow. Self-submission is not grounds for rejection.

| Label | Color | Purpose |
| --- | --- | --- |
| `curation: under review` | `DBEAFE` | Editorial review in progress |
| `curation: needs justification` | `FEF3C7` | More evidence required |
| `curation: accepted` | `D1FAE5` | Accepted on editorial grounds |
| `curation: declined` | `FECACA` | Declined on editorial grounds |
| `curation: revisit later` | `E0E7FF` | May be reconsidered if materially improved |
| `submission: affiliated` | `E5E7EB` | Creator or representative disclosed affiliation |
| `scope: mismatch` | `F3D5D5` | Does not fit the collection's scope |

Review existing open submissions individually after publishing the updated policy. Do not infer AI usage from a project's appearance or automatically close submissions using a score, label or model prediction.

### Synchronize labels

The configuration in [curation-labels.json](curation-labels.json) is the source of truth. Run `node .github/scripts/sync-curation-labels.mjs` from a locally authenticated GitHub CLI session for a dry run, then add `--apply` to create or update only these labels. Alternatively, run the **Sync curation labels** workflow manually after merging it into the default branch. Existing unrelated labels are preserved.
