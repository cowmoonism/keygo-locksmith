# Public staging implementation captures

This directory holds the six full-page captures of the restored Next.js homepage at 320, 390, 768, 1024, 1440, and 1920 CSS pixels. These are implementation evidence, not the immutable production authority and not Playwright regression baselines.

Before final acceptance, the files are captured from the deployed public Cloudflare staging URL. The 390px and 1440px files are also used to create labelled side-by-side comparison evidence.

The current files were captured from `https://keygo-locksmith-staging.withered-cell-4235.workers.dev` after the connected branch deployment of `ab17e10`. The capture performs the same controlled scroll as the interaction-normalized production comparison so legacy reveal animations cannot create false opacity differences.

`before-restoration-measurements.json` records the migration redesign before this corrective task. `measurements.json` records the restored public staging build.
