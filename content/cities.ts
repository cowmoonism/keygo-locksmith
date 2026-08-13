import type { CityContent } from "./types";

const pendingOwnerReview = {
  uniqueIntroduction: true,
  uniqueServiceContext: true,
  uniqueFaqs: true,
  verifiedLocalEvidence: false,
  usefulNearbyLinks: true,
  uniqueMetadata: true,
  noInventedClaims: true,
  ownerReviewComplete: false,
} as const;

export const cities = [
  {
    slug: "everett",
    name: "Everett",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area with an owner-provided Everett residential rekey project record.",
    seoTitle: "Locksmith in Everett, WA",
    seoDescription:
      "Request mobile locksmith help in Everett for supported vehicle, home, or business lock and key work. KeyGo confirms scope, authorization, and pricing before dispatch.",
    h1: "Mobile locksmith service in Everett",
    listingSummary:
      "Everett requests are reviewed for the exact lock or key issue, authorization, equipment needs, and service coverage before dispatch.",
    introduction:
      "Everett customers can start with the problem they need solved: a supported vehicle key or lockout, a residential lock concern, or commercial door hardware. KeyGo reviews the job details and authorization before confirming whether mobile service can be scheduled. An owner-provided Everett rekey project is the only local work evidence referenced here.",
    serviceContext:
      "KeyGo operates as a mobile locksmith, not an Everett walk-in shop. The service address and the affected lock, door, key, or vehicle are confirmed during the request. For ownership-sensitive work, the technician must be able to review identification and appropriate vehicle or property authorization before service begins.",
    relevantServiceSlugs: ["lock-rekeying", "car-lockout", "commercial-locksmith"],
    faqs: [
      {
        question: "What should I have ready for an Everett rekey request?",
        answer:
          "Describe how many locks need attention and whether the existing keys are available. Be ready to show identification and proof that you are authorized to change the property locks; final scope and pricing are confirmed before dispatch.",
      },
      {
        question: "Can I visit a KeyGo storefront in Everett?",
        answer:
          "No public walk-in storefront is represented. KeyGo handles supported Everett requests as a mobile service after the address, job scope, authorization requirements, and availability have been confirmed directly.",
      },
    ],
    nearbyPublishedSlugs: ["marysville", "lake-stevens", "kirkland"],
    quality: { ...pendingOwnerReview, verifiedLocalEvidence: true },
  },
  {
    slug: "marysville",
    name: "Marysville",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area retained from the original website; no local case study is claimed.",
    seoTitle: "Mobile Locksmith Help in Marysville, WA",
    seoDescription:
      "Ask KeyGo about supported mobile locksmith work in Marysville. Share the lock, key, vehicle, or door problem so scope and authorization can be checked first.",
    h1: "Request mobile locksmith help in Marysville",
    listingSummary:
      "For a Marysville request, describe the problem first; KeyGo checks service fit, authorization, and the estimate before scheduling.",
    introduction:
      "A useful Marysville locksmith request begins with the actual symptom, not a guessed repair. Tell KeyGo whether the issue involves a vehicle, a home lock, or business door hardware and what is no longer working. Those details allow the team to check service fit and explain what identification or authorization will be required before any visit is arranged.",
    serviceContext:
      "Marysville is part of the confirmed mobile service inventory, but this page does not claim a local office or guaranteed availability. KeyGo first reviews the requested work, supported hardware or vehicle details, and the caller's authority to approve access. Any estimate and scheduling window must be confirmed for the individual request.",
    relevantServiceSlugs: ["automotive-locksmith", "residential-locksmith", "lock-rekeying"],
    faqs: [
      {
        question: "How do I describe a lock problem when requesting service in Marysville?",
        answer:
          "Explain whether the key turns, whether the door or vehicle is currently secured, and what changed before the problem started. Clear symptoms help KeyGo assess service fit without promising a repair before the hardware is reviewed.",
      },
      {
        question: "When will KeyGo quote a Marysville locksmith job?",
        answer:
          "KeyGo discusses an estimate after confirming the service type and relevant details. The final price depends on the actual scope and is confirmed before work begins; this page does not set a city-specific rate.",
      },
    ],
    nearbyPublishedSlugs: ["everett", "arlington", "lake-stevens"],
    quality: pendingOwnerReview,
  },
  {
    slug: "arlington",
    name: "Arlington",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area retained from the original website; no local case study is claimed.",
    seoTitle: "Request a Mobile Locksmith in Arlington, WA",
    seoDescription:
      "Contact KeyGo for an Arlington locksmith request involving supported automotive, residential, or commercial work. Coverage and job requirements are confirmed first.",
    h1: "Mobile locksmith requests in Arlington",
    listingSummary:
      "Arlington service is confirmed request by request after KeyGo reviews the job type, exact address, and proof of authorization needed.",
    introduction:
      "For an Arlington lock or key problem, provide the service address together with a precise description of the vehicle, door, key, or hardware involved. KeyGo uses that information to decide whether the work is supported and what documentation must be available. This page intentionally avoids assumptions about timing, travel, or technician location.",
    serviceContext:
      "Service in Arlington is mobile and arranged only after the request is reviewed; KeyGo does not present an Arlington storefront. Vehicle entry and key work require proof of ownership or permission, while residential and commercial requests require authority over the property. Scope, estimate, and availability are confirmed directly rather than promised on a location page.",
    relevantServiceSlugs: ["car-key-replacement", "home-lockout", "deadbolt-installation"],
    faqs: [
      {
        question: "What vehicle information helps with an Arlington key request?",
        answer:
          "Provide the year, make, model, key type if known, and a description of what the key currently does. KeyGo can then check whether the vehicle and requested work are supported before dispatch is discussed.",
      },
      {
        question: "Why does an Arlington lockout request require authorization?",
        answer:
          "Locksmith work can grant access or create keys, so KeyGo must confirm that the requester is permitted to access the vehicle or property. The exact documents depend on the job and are reviewed before work starts.",
      },
    ],
    nearbyPublishedSlugs: ["marysville", "lake-stevens", "everett"],
    quality: pendingOwnerReview,
  },
  {
    slug: "lake-stevens",
    name: "Lake Stevens",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area retained from the original website; no local case study is claimed.",
    seoTitle: "Mobile Lock and Key Service in Lake Stevens, WA",
    seoDescription:
      "Send KeyGo the details of a supported Lake Stevens lock or key request. Mobile service, required authorization, and the estimate are confirmed individually.",
    h1: "Mobile lock and key help in Lake Stevens",
    listingSummary:
      "Lake Stevens inquiries are matched to an existing KeyGo service only after the affected key, lock, door, or vehicle is identified.",
    introduction:
      "Lake Stevens customers do not need to diagnose a lock or key failure before asking for help. Start by identifying whether the request concerns a vehicle, residence, or business and describe the current symptom. KeyGo will compare that information with its supported services, then confirm authorization requirements and whether a mobile visit can be offered.",
    serviceContext:
      "KeyGo lists Lake Stevens as a confirmed service area without claiming a shop, office, or technician base there. Each inquiry is screened for the exact service needed and the information required to perform it responsibly. Scheduling and pricing are provided for the request itself, not inferred from the city name or advertised as a guaranteed response.",
    relevantServiceSlugs: ["smart-key-programming", "lock-rekeying", "commercial-locksmith"],
    faqs: [
      {
        question: "Can KeyGo confirm smart-key support before a Lake Stevens visit?",
        answer:
          "Support depends on the vehicle and key system. Share the year, make, model, and whether any working key remains so KeyGo can review compatibility and equipment needs before confirming the request.",
      },
      {
        question: "What happens after I submit a Lake Stevens service request?",
        answer:
          "KeyGo reviews the contact details, service category, scope, and authorization needs. A visit is not treated as confirmed until availability, an estimate, and the information needed for the job have been discussed directly.",
      },
    ],
    nearbyPublishedSlugs: ["everett", "marysville", "arlington"],
    quality: pendingOwnerReview,
  },
  {
    slug: "snohomish",
    name: "Snohomish",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "monroe",
    name: "Monroe",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "mukilteo",
    name: "Mukilteo",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "mill-creek",
    name: "Mill Creek",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "lynnwood",
    name: "Lynnwood",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "edmonds",
    name: "Edmonds",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "bothell",
    name: "Bothell",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "mountlake-terrace",
    name: "Mountlake Terrace",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "shoreline",
    name: "Shoreline",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "kenmore",
    name: "Kenmore",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "kirkland",
    name: "Kirkland",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area retained from the original website; no local case study is claimed.",
    seoTitle: "Kirkland, WA Mobile Locksmith",
    seoDescription:
      "Review how to request supported mobile locksmith service in Kirkland. KeyGo checks access authority, job scope, compatibility, and pricing before dispatch.",
    h1: "Mobile locksmith service for Kirkland requests",
    listingSummary:
      "Kirkland requests are assessed for access authority and hardware or vehicle compatibility before a mobile visit is confirmed.",
    introduction:
      "A Kirkland locksmith inquiry may involve access, a key that no longer works, or hardware that needs attention. The first step is to identify who controls the vehicle or property and describe the affected equipment. KeyGo reviews those facts before offering a supported service, which avoids treating every lock problem as the same repair.",
    serviceContext:
      "This is a mobile service-area page, not a claim of a Kirkland business location. Requests involving shared, managed, or commercial property must come from someone authorized to approve the work. Automotive requests likewise require ownership or permission. KeyGo confirms the appropriate service, estimate, and scheduling details after that context is understood.",
    relevantServiceSlugs: ["commercial-locksmith", "master-key-systems", "smart-lock-installation"],
    faqs: [
      {
        question: "Who can authorize locksmith work for a Kirkland business property?",
        answer:
          "The requester must be able to show that they control the affected door or are permitted by the owner or responsible manager to approve the work. KeyGo confirms the documentation needed for the specific request.",
      },
      {
        question: "Can a Kirkland smart-lock request be confirmed from the model alone?",
        answer:
          "The model is helpful, but installation also depends on the existing door and hardware condition. KeyGo reviews compatibility and the requested function before confirming scope or recommending a supported service.",
      },
    ],
    nearbyPublishedSlugs: ["bellevue", "seattle", "everett"],
    quality: pendingOwnerReview,
  },
  {
    slug: "redmond",
    name: "Redmond",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "bellevue",
    name: "Bellevue",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area retained from the original website; no local case study is claimed.",
    seoTitle: "Mobile Locksmith Service in Bellevue, WA",
    seoDescription:
      "Contact KeyGo about supported Bellevue vehicle, residential, or business locksmith work. Service scope and authority to approve access are verified first.",
    h1: "Request mobile locksmith service in Bellevue",
    listingSummary:
      "Bellevue service requests begin with the affected asset and the caller's authority to approve entry, keys, or hardware changes.",
    introduction:
      "Bellevue requests are easiest to assess when the caller separates the access problem from the desired outcome. Explain what needs to open, lock, rekey, or operate and whether it belongs to a vehicle, residence, or business. KeyGo then checks the request against supported services and identifies any ownership, management, or compatibility information still needed.",
    serviceContext:
      "KeyGo does not advertise a Bellevue storefront or a standing technician location. Mobile work is considered after the service address, affected asset, and authorization are clear. If another person or organization controls the property, obtain their permission before requesting changes. Estimate and availability remain specific to the reviewed job.",
    relevantServiceSlugs: ["access-control", "commercial-locksmith", "car-key-replacement"],
    faqs: [
      {
        question: "What details help KeyGo assess Bellevue access-control work?",
        answer:
          "Describe the existing door hardware, the access function you need, and who is authorized to approve changes. KeyGo will determine whether the requested system is supported before proposing scope or scheduling.",
      },
      {
        question: "Can a tenant request a lock change in Bellevue?",
        answer:
          "A tenant should be prepared to show identity and permission to alter the lock when the property owner or manager controls that decision. KeyGo reviews authorization for the individual job before work begins.",
      },
    ],
    nearbyPublishedSlugs: ["kirkland", "seattle"],
    quality: pendingOwnerReview,
  },
  {
    slug: "mercer-island",
    name: "Mercer Island",
    status: "draft",
    indexable: false,
    publicationReason: "Confirmed area but no independently reviewed city content yet.",
  },
  {
    slug: "seattle",
    name: "Seattle",
    status: "published",
    indexable: true,
    publicationReason: "Confirmed service area retained from the original website; no local case study is claimed.",
    seoTitle: "Request Locksmith Service in Seattle, WA",
    seoDescription:
      "Start a Seattle mobile locksmith request with KeyGo by sharing the problem and authorization details. Supported service, pricing, and timing are confirmed directly.",
    h1: "Request mobile locksmith service in Seattle",
    listingSummary:
      "Seattle inquiries are reviewed individually so KeyGo can confirm the supported service, required proof, estimate, and scheduling window.",
    introduction:
      "A Seattle service request should identify the immediate lock or key problem and the result the customer needs, whether that is authorized entry, a supported key service, rekeying, or hardware work. KeyGo uses the information provided to select the relevant existing service and to explain what must be verified before a mobile appointment can be confirmed.",
    serviceContext:
      "The Seattle coverage listing describes a mobile service area and does not represent a neighborhood office or walk-in counter. KeyGo confirms requests individually because equipment, authorization, and work scope differ. Published hours are not a guarantee of immediate dispatch; the actual estimate and scheduling window are discussed with the customer.",
    relevantServiceSlugs: ["car-lockout", "home-lockout", "commercial-locksmith"],
    faqs: [
      {
        question: "Does the published schedule guarantee immediate Seattle dispatch?",
        answer:
          "No. The hours show when requests may be handled, while actual scheduling depends on the specific job and current availability. KeyGo confirms a window directly instead of publishing a city-wide response guarantee.",
      },
      {
        question: "What proof should I prepare for a Seattle lock or key request?",
        answer:
          "Have photo identification and evidence that you own or are permitted to access the vehicle or property. Business and managed-property requests may require confirmation from an authorized decision-maker.",
      },
    ],
    nearbyPublishedSlugs: ["bellevue", "kirkland", "everett"],
    quality: pendingOwnerReview,
  },
] as const satisfies readonly CityContent[];

export type CitySlug = (typeof cities)[number]["slug"];
export const cityMap: ReadonlyMap<string, CityContent> = new Map(cities.map((city) => [city.slug, city]));
export const publishedCities = cities.filter((city) => city.status === "published" && city.indexable);
export const draftCities = cities.filter((city) => city.status === "draft" || !city.indexable);
