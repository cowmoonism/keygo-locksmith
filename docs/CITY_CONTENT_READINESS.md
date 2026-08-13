# City content readiness

Review date: 2026-08-12. Inventory source: the 19-city owner-confirmed list already in the repository. “Gate pass” means the automated editorial/technical minimum passes; it does not mean the owner has approved the newly revised copy.

## Seven published pages

| City         | Editorial quality audit                                                                         | Local evidence                               | Owner review            | Gate | Notes                                                                                                                   |
| ------------ | ----------------------------------------------------------------------------------------------- | -------------------------------------------- | ----------------------- | ---- | ----------------------------------------------------------------------------------------------------------------------- |
| Everett      | Pass: unique metadata, H1, introduction, service context, service links, FAQs, and nearby links | Yes: owner-provided residential rekey record | Pending on current copy | Pass | The introduction identifies the evidence conservatively; no quantity, testimonial, travel, or response claim was added. |
| Marysville   | Pass: problem-first introduction and estimate/symptom FAQs are distinct                         | None claimed                                 | Pending on current copy | Pass | No storefront, parking, landmark, technician-location, or availability claim.                                           |
| Arlington    | Pass: request-detail and authorization focus is distinct                                        | None claimed                                 | Pending on current copy | Pass | No rural, distance, reception, travel-time, or response claim.                                                          |
| Lake Stevens | Pass: diagnosis-free request preparation and compatibility FAQ are distinct                     | None claimed                                 | Pending on current copy | Pass | No roadside, parking, landmark, or immediate-dispatch claim.                                                            |
| Kirkland     | Pass: authorization and managed-property decision context is distinct                           | None claimed                                 | Pending on current copy | Pass | Conditional authorization guidance does not claim a local office or building mix.                                       |
| Bellevue     | Pass: affected-asset and approval-scope content is distinct                                     | None claimed                                 | Pending on current copy | Pass | No garage, parking, local office, customer, or availability assertion.                                                  |
| Seattle      | Pass: requested outcome and scheduling-expectation content is distinct                          | None claimed                                 | Pending on current copy | Pass | Published hours are expressly separated from guaranteed dispatch; no neighborhood or traffic claim.                     |

The seven pages use only existing KeyGo services. Each canonical is `https://keygolocksmith.com/service-areas/<slug>`, each city is represented as `Service.areaServed`, and no page creates a fake address. Automated normalized-prose comparison currently reports zero clone pairs.

## Twelve draft cities

| City              | Slug                | Brief                                                                                       | Owner review | Recommendation |
| ----------------- | ------------------- | ------------------------------------------------------------------------------------------- | ------------ | -------------- |
| Snohomish         | `snohomish`         | Complete structured brief; real questions and distinct operating context still needed       | Not started  | Keep draft     |
| Monroe            | `monroe`            | Complete structured brief; real questions and supported-service priority still needed       | Not started  | Keep draft     |
| Mukilteo          | `mukilteo`          | Complete structured brief; real request pattern and preparation context still needed        | Not started  | Keep draft     |
| Mill Creek        | `mill-creek`        | Complete structured brief; real inquiry and owner-approved property guidance still needed   | Not started  | Keep draft     |
| Lynnwood          | `lynnwood`          | Complete structured brief; genuine question and service limitation still needed             | Not started  | Keep draft     |
| Edmonds           | `edmonds`           | Complete structured brief; observed demand and owner-reviewed service emphasis still needed | Not started  | Keep draft     |
| Bothell           | `bothell`           | Complete structured brief; genuine questions and distinct factual context still needed      | Not started  | Keep draft     |
| Mountlake Terrace | `mountlake-terrace` | Complete structured brief; distinct need and preparation guidance still needed              | Not started  | Keep draft     |
| Shoreline         | `shoreline`         | Complete structured brief; real inquiry pattern and current constraint still needed         | Not started  | Keep draft     |
| Kenmore           | `kenmore`           | Complete structured brief; job/questions and supported-hardware context still needed        | Not started  | Keep draft     |
| Redmond           | `redmond`           | Complete structured brief; actual service questions and compatibility guidance still needed | Not started  | Keep draft     |
| Mercer Island     | `mercer-island`     | Complete structured brief; genuine question/job and useful verified context still needed    | Not started  | Keep draft     |

Every machine-readable brief includes search intent, primary questions, relevant existing services, nearby confirmed service cities, verified facts, missing owner facts, FAQ topics, evidence/photo requirements, review state, and a keep-draft recommendation. They are editorial inputs, not finished public copy. Draft routes remain absent from static generation and sitemap.
