import type { CitySlug } from "./cities";
import type { ServiceSlug } from "./services";

export interface CityEditorialBrief {
  readonly city: string;
  readonly slug: CitySlug;
  readonly searchIntent: string;
  readonly primaryCustomerQuestions: readonly string[];
  readonly relevantExistingServices: readonly ServiceSlug[];
  readonly nearbyConfirmedServiceCities: readonly CitySlug[];
  readonly factsAlreadyVerified: readonly string[];
  readonly factsStillNeededFromOwner: readonly string[];
  readonly potentialFaqTopics: readonly string[];
  readonly potentialRealJobEvidence: string;
  readonly photosNeeded: string;
  readonly ownerReviewStatus: "not-started" | "in-review" | "complete";
  readonly publicationRecommendation: "keep-draft" | "ready-for-gate";
}

const verifiedFacts = [
  "The city is in the owner-confirmed KeyGo service-area inventory.",
  "KeyGo is represented as a mobile service and no public storefront is claimed in this city.",
] as const;

const evidenceNeeded =
  "A real completed job in the city with service scope, owner confirmation, and permission to publish; omit this section until supplied.";
const photoNeeded =
  "An owner-supplied job photo with permission, accurate alt-text context, and no visible customer or security-sensitive information.";

export const cityEditorialBriefs = [
  {
    city: "Snohomish",
    slug: "snohomish",
    searchIntent: "Find and evaluate a mobile locksmith for a vehicle, home, or business request in Snohomish.",
    primaryCustomerQuestions: ["Is my exact service supported?", "What proof and job details should I prepare?"],
    relevantExistingServices: ["automotive-locksmith", "lock-rekeying", "commercial-locksmith"],
    nearbyConfirmedServiceCities: ["lake-stevens", "everett", "monroe"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "Which service questions Snohomish callers ask most often.",
      "Any city-specific operating detail that materially changes customer preparation.",
    ],
    potentialFaqTopics: ["How service fit is confirmed", "Authorization needed for entry or rekeying"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
  {
    city: "Monroe",
    slug: "monroe",
    searchIntent: "Understand whether KeyGo can accept a supported mobile lock or key request in Monroe.",
    primaryCustomerQuestions: ["Can the job be assessed before dispatch?", "When is an estimate confirmed?"],
    relevantExistingServices: ["car-key-replacement", "home-lockout", "deadbolt-installation"],
    nearbyConfirmedServiceCities: ["snohomish", "lake-stevens", "redmond"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "A Monroe-specific customer question observed in real calls.",
      "Supported work that the owner wants prioritized without making an availability promise.",
    ],
    potentialFaqTopics: ["Information needed for a key estimate", "How mobile appointments are confirmed"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
  {
    city: "Mukilteo",
    slug: "mukilteo",
    searchIntent: "Request mobile locksmith assessment for an authorized Mukilteo vehicle or property issue.",
    primaryCustomerQuestions: ["What ownership evidence is accepted?", "Which vehicle or door details are needed?"],
    relevantExistingServices: ["car-lockout", "smart-key-programming", "residential-locksmith"],
    nearbyConfirmedServiceCities: ["everett", "lynnwood", "edmonds"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "Common supported request type from actual Mukilteo inquiries.",
      "Any verified access or preparation issue worth explaining without naming landmarks or parking claims.",
    ],
    potentialFaqTopics: ["Vehicle ownership verification", "Compatibility checks before a smart-key visit"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
  {
    city: "Mill Creek",
    slug: "mill-creek",
    searchIntent: "Compare supported residential, automotive, and commercial locksmith options for Mill Creek.",
    primaryCustomerQuestions: [
      "Which existing service matches my problem?",
      "Who must approve work on managed property?",
    ],
    relevantExistingServices: ["lock-rekeying", "smart-lock-installation", "commercial-locksmith"],
    nearbyConfirmedServiceCities: ["everett", "lynnwood", "bothell"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "Real Mill Creek inquiry patterns that would make the page distinct.",
      "Owner-approved guidance for property authorization or supported hardware.",
    ],
    potentialFaqTopics: ["Permission for managed-property work", "When smart-lock compatibility can be confirmed"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
  {
    city: "Lynnwood",
    slug: "lynnwood",
    searchIntent: "Find the correct KeyGo service for a mobile lock, key, or access request in Lynnwood.",
    primaryCustomerQuestions: ["What information prevents an unsupported dispatch?", "Does KeyGo have a local shop?"],
    relevantExistingServices: ["automotive-locksmith", "home-lockout", "access-control"],
    nearbyConfirmedServiceCities: ["edmonds", "mountlake-terrace", "shoreline"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "A useful question drawn from genuine Lynnwood customers.",
      "Any service limitation or preparation advice the owner has verified for this market.",
    ],
    potentialFaqTopics: ["Mobile service versus a walk-in location", "Details needed to screen an access request"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
  {
    city: "Edmonds",
    slug: "edmonds",
    searchIntent: "Check mobile service fit and authorization requirements for an Edmonds locksmith request.",
    primaryCustomerQuestions: ["Can service be scheduled for my exact job?", "What determines final pricing?"],
    relevantExistingServices: ["car-key-duplication", "lock-rekeying", "master-key-systems"],
    nearbyConfirmedServiceCities: ["lynnwood", "mountlake-terrace", "shoreline"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "Actual Edmonds service demand or recurring question observed by the business.",
      "Owner-reviewed wording for the relevant supported services and their limits.",
    ],
    potentialFaqTopics: ["How final scope changes an estimate", "Authorization for duplicate keys or master-key work"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
  {
    city: "Bothell",
    slug: "bothell",
    searchIntent: "Evaluate KeyGo for a supported mobile vehicle, residential, or business job in Bothell.",
    primaryCustomerQuestions: ["Which hardware and vehicles are supported?", "What happens before work starts?"],
    relevantExistingServices: ["ignition-repair", "deadbolt-installation", "commercial-locksmith"],
    nearbyConfirmedServiceCities: ["mill-creek", "kenmore", "kirkland"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "Verified examples of questions received from Bothell customers.",
      "A factual service-context distinction that is useful without claiming local infrastructure.",
    ],
    potentialFaqTopics: ["Supported ignition assessment", "Approval required before door hardware changes"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
  {
    city: "Mountlake Terrace",
    slug: "mountlake-terrace",
    searchIntent: "Prepare and submit an authorized mobile locksmith request in Mountlake Terrace.",
    primaryCustomerQuestions: ["What should I explain on the first call?", "How is property authority checked?"],
    relevantExistingServices: ["home-lockout", "lock-rekeying", "car-key-replacement"],
    nearbyConfirmedServiceCities: ["lynnwood", "shoreline", "edmonds"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "A distinct Mountlake Terrace customer need supported by business records.",
      "Owner-approved preparation guidance beyond the reusable service-page information.",
    ],
    potentialFaqTopics: ["First-call information", "Proof needed for property or vehicle access"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
  {
    city: "Shoreline",
    slug: "shoreline",
    searchIntent: "Determine whether a Shoreline lock or key problem matches a supported KeyGo mobile service.",
    primaryCustomerQuestions: ["How is service compatibility checked?", "Is scheduling guaranteed by published hours?"],
    relevantExistingServices: ["all-keys-lost", "residential-locksmith", "access-control"],
    nearbyConfirmedServiceCities: ["mountlake-terrace", "seattle", "kenmore"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "A real Shoreline question or service pattern that supports distinct copy.",
      "Any current service constraint customers should know before requesting dispatch.",
    ],
    potentialFaqTopics: ["Vehicle details for all-keys-lost work", "Published hours versus confirmed scheduling"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
  {
    city: "Kenmore",
    slug: "kenmore",
    searchIntent: "Request a scoped mobile locksmith assessment for a Kenmore vehicle or property.",
    primaryCustomerQuestions: [
      "What can be assessed from photos or model information?",
      "When is authorization reviewed?",
    ],
    relevantExistingServices: ["smart-lock-installation", "master-key-systems", "car-lockout"],
    nearbyConfirmedServiceCities: ["bothell", "kirkland", "shoreline"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "Owner-verified Kenmore service questions or job records.",
      "Specific supported hardware context that would add value beyond generic service copy.",
    ],
    potentialFaqTopics: ["Pre-dispatch hardware information", "Authority for master-key or access changes"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
  {
    city: "Redmond",
    slug: "redmond",
    searchIntent: "Assess a supported automotive, home, or business locksmith request for mobile service in Redmond.",
    primaryCustomerQuestions: ["Can equipment needs be checked beforehand?", "Which person may approve business work?"],
    relevantExistingServices: ["smart-key-programming", "smart-lock-installation", "commercial-locksmith"],
    nearbyConfirmedServiceCities: ["kirkland", "bellevue", "monroe"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "Actual Redmond service questions supported by call or job records.",
      "Owner-confirmed compatibility or authorization guidance appropriate for a city page.",
    ],
    potentialFaqTopics: ["Equipment checks for supported programming", "Business authorization before service"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
  {
    city: "Mercer Island",
    slug: "mercer-island",
    searchIntent: "Learn how to request authorized KeyGo mobile locksmith work in Mercer Island.",
    primaryCustomerQuestions: ["What makes a request eligible for dispatch?", "How are scope and price confirmed?"],
    relevantExistingServices: ["lock-rekeying", "deadbolt-installation", "automotive-locksmith"],
    nearbyConfirmedServiceCities: ["seattle", "bellevue", "kirkland"],
    factsAlreadyVerified: verifiedFacts,
    factsStillNeededFromOwner: [
      "A genuine Mercer Island customer question or completed-job record.",
      "Useful owner-verified service context that does not rely on travel, landmark, or response-time claims.",
    ],
    potentialFaqTopics: ["How dispatch eligibility is confirmed", "What can change a quoted scope"],
    potentialRealJobEvidence: evidenceNeeded,
    photosNeeded: photoNeeded,
    ownerReviewStatus: "not-started",
    publicationRecommendation: "keep-draft",
  },
] as const satisfies readonly CityEditorialBrief[];
