# Owner decisions required

The application can be completed and tested without these answers. The affected facts will remain conservative or disabled until the owner confirms them.

## Blocking only for final production operations

- Cloudflare account access, Workers subdomain/custom-domain permission, and staging/production environment identifiers.
- The intended production cutover window and explicit approval to change production traffic. The migration task does not authorize a production deploy.
- Lead-delivery credentials and preferred provider. The existing Google Forms destination can be supported server-side only if its continued use is approved; otherwise configure a transactional email/webhook provider through environment secrets.

## Business facts needing confirmation

- Confirm that license `605978466-001-0001` is current and may be displayed publicly.
- Confirm whether `9009 W MALL DR APT 2411, EVERETT, WA 98208` is a customer-facing storefront. Until confirmed, `isPublicStorefront` is `false`, the street address is omitted from UI/schema, and business schema uses service-area wording only.
- Confirm whether coordinates `47.9789, -122.2021` are accurate and authorized for publication. They remain omitted while the storefront flag is false.
- Confirm the exact local-time interpretation of `8 AM - 12 AM Daily`, including holiday exceptions.
- Confirm whether the advertised `30–45 minute` and `45–60 minute` response ranges are promises, historical averages, or estimates. The migration will label them as estimates and avoid city-specific ETA guarantees.
- Confirm the scope and exclusions of the one-year warranty and one-month remote-battery warranty.
- Confirm the existing price floors and whether tax, parts, after-hours, mileage, and service-call fees are included.
- Confirm that all car-brand service claims and the list of brands not serviced are current.

## Content needed before expanding local landing pages

- Verifiable, city-specific service examples (without private customer data).
- Verifiable customer reviews with source/platform, date, rating, and permission to republish.
- Named technician credentials, if the owner wants author/entity details.
- Real images for the three legacy placeholder cards, including permission and useful descriptive context.
- Any actual office/service-hub details that can be publicly disclosed without fabricating a local presence.

