# Eavesdrop Plan

## Setup
- **project_id**: Dedicated R&J Wood Project (API Token: `phc_BAnWVrwDtB7tCV6eHhfQcbshoERVUE7rmz5nUD6HBQgT`)
- **region**: US (https://us.i.posthog.com)
- **site_url**: https://rjwoodtrading.com
- **install_method**: react-vite (posthog-js)
- **tracking_mode**: cookieless / memory tracking (`persistence: 'memory'`)
- **conversion_definition**: `conversion_completed` (Quote PDF downloaded via LeadCaptureModal on `/quote`)
- **install_date**: 2026-09-18
- **internal_filtering**: Configured on PostHog cohort `576087` (`rossiandrea18@gmail.com`, `info@rjwoodtrading.com`, `$internal_or_test_user = true`)
- **verification_status**: Verified in live test (pageviews, autocaptured clicks, and conversion_completed event confirmed in PostHog)

## Archetypes

### 14-Day Maturation Check (2026-10-23)
- **Status**: Analyzed (35 days elapsed since install on 2026-09-18)
- **14-Day Window**: 2026-10-09 to 2026-10-23
- **Unique Visitors**: 27
- **Conversions**: 1 (`conversion_completed` via Quote PDF download on `/quote`)
- **Threshold Check (>= 20 visitors per archetype)**: 0 groups met the 20-visitor threshold.
  - *Instant Quote / Pricing Seekers*: 2 visitors (1 conversion) — Engaged with `/quote`, calculated dimensions, generated PDF
  - *Catalog & Compliance Explorers*: 2 visitors (0 conversions) — Navigated `/products`, `/wood-comparison`, `/compliance`, `/vitrex`
  - *Content / Direct Readers*: 23 visitors — Viewed homepage or specific blog articles without navigation clicks
- **Recommendation**: In accordance with Rule 5, no groups cleared the 20-visitor threshold. Wait an additional week or drive targeted traffic before locking permanent archetype IDs (`a1`, `a2`, `a3`).

| id | name | trigger_links | visitors | conversions | what_they_engage_with | status |
|---|---|---|---|---|---|---|
| *pending* | *Awaiting >= 20 visitors per group* | — | — | — | — | gathering_signal |

## Pages

## Live
