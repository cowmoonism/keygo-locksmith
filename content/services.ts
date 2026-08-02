import type { ServicePageContent } from "./types";

export const services = [
  {
    slug: "car-lockout",
    title: "Car Lockout Service",
    shortTitle: "Car lockouts",
    category: "automotive",
    summary: "Mobile vehicle entry using non-damaging techniques whenever the lock condition allows.",
    intro:
      "If your keys are locked in the vehicle, KeyGo confirms the vehicle and ownership details before starting. The technician begins with non-destructive entry methods and explains any change in approach before work continues.",
    features: ["Mobile service at the vehicle", "Ownership verification before entry", "Non-destructive methods first"],
    preparation: [
      "Have photo ID available",
      "Have registration, title, or other ownership proof",
      "Share the vehicle year, make, model, and exact location",
    ],
    pricing: [{ label: "Car lockout", value: "from $79" }],
    relatedSlugs: ["car-key-replacement", "car-key-duplication", "ignition-repair"],
    faqs: [
      {
        question: "What proof is needed for a car lockout?",
        answer:
          "Have photo ID and vehicle registration, title, or another document that shows you are authorized to access the vehicle.",
      },
      {
        question: "Will a car lockout damage the vehicle?",
        answer:
          "The technician starts with non-destructive entry methods when the vehicle and lock condition allow and explains any necessary change before continuing.",
      },
    ],
  },
  {
    slug: "car-key-replacement",
    title: "Car Key Replacement",
    shortTitle: "Car key replacement",
    category: "automotive",
    summary: "On-site replacement options when all vehicle keys are lost.",
    intro:
      "Key replacement depends on the vehicle year, make, model, key style, and immobilizer system. Share those details before dispatch so the technician can confirm coverage and bring the appropriate equipment.",
    features: ["All-keys-lost service", "Mechanical key cutting when supported", "Programming coordinated on site"],
    preparation: [
      "Provide the VIN when requested",
      "Have photo ID and ownership proof",
      "Describe whether the vehicle uses a blade, remote, or proximity key",
    ],
    pricing: [{ label: "All car keys lost", value: "from $120" }],
    relatedSlugs: ["car-key-duplication", "smart-key-programming", "immobilizer-programming"],
    faqs: [
      {
        question: "What details are needed for a replacement car key?",
        answer:
          "Share the vehicle year, make, model, key style, exact location, and VIN when requested, and have ownership proof ready.",
      },
      {
        question: "Can KeyGo confirm replacement-key support before dispatch?",
        answer:
          "KeyGo checks the supplied vehicle details and confirms coverage, required equipment, and an estimate before scheduling.",
      },
    ],
  },
  {
    slug: "car-key-duplication",
    title: "Car Key Duplication",
    shortTitle: "Car key duplication",
    category: "automotive",
    summary: "Duplicate vehicle keys and remotes for supported makes and models.",
    intro:
      "A working key can simplify duplication, but the exact process still depends on the vehicle and transponder system. KeyGo confirms compatibility and the estimate before cutting or programming begins.",
    features: [
      "Blade-key duplication",
      "Transponder-key options",
      "Remote and proximity-key options for supported vehicles",
    ],
    preparation: [
      "Bring the working key if available",
      "Share the year, make, and model",
      "Ask whether the quoted price includes programming",
    ],
    pricing: [{ label: "Car key duplicate", value: "from $120" }],
    relatedSlugs: ["car-key-replacement", "smart-key-programming", "immobilizer-programming"],
    faqs: [
      {
        question: "Do I need a working key for car key duplication?",
        answer:
          "A working key can simplify duplication. Compatibility and the exact cutting or programming process still depend on the vehicle.",
      },
      {
        question: "Is programming included with a duplicated key?",
        answer:
          "Ask KeyGo to confirm whether cutting, remote functions, and programming are included in the estimate for your specific vehicle.",
      },
    ],
  },
  {
    slug: "smart-key-programming",
    title: "Smart Key Programming",
    shortTitle: "Smart key programming",
    category: "automotive",
    summary: "Programming for supported proximity and smart-key systems.",
    intro:
      "Smart-key support varies by vehicle platform and model year. KeyGo checks compatibility before dispatch and verifies ownership before connecting programming equipment to the vehicle.",
    features: ["Proximity-key programming", "Supported remote pairing", "Mobile diagnostic and programming equipment"],
    preparation: [
      "Provide the exact vehicle year, make, and model",
      "Keep every available key with the vehicle",
      "Have photo ID and ownership proof",
    ],
    pricing: [{ label: "Smart or proximity key", value: "from $120" }],
    relatedSlugs: ["immobilizer-programming", "car-key-replacement", "car-key-duplication"],
    faqs: [
      {
        question: "Can every smart key be programmed on site?",
        answer:
          "No. Support varies by vehicle platform, model year, and key type, so compatibility is checked before dispatch.",
      },
      {
        question: "Should I bring every available smart key?",
        answer: "Yes. Keep every available key with the vehicle because some programming procedures may require them.",
      },
    ],
  },
  {
    slug: "ignition-repair",
    title: "Ignition Repair",
    shortTitle: "Ignition repair",
    category: "automotive",
    summary: "Diagnosis and repair options for supported mechanical ignition problems.",
    intro:
      "A key that will not turn can be caused by the key, cylinder, steering lock, or another vehicle system. The technician diagnoses the condition first and confirms the repair plan before replacing parts.",
    features: [
      "Ignition-cylinder diagnosis",
      "Repair or replacement options when supported",
      "Key cutting coordinated with the repair",
    ],
    preparation: [
      "Do not force a key that is binding",
      "Share symptoms and any recent key damage",
      "Have ownership documents ready",
    ],
    pricing: [{ label: "Ignition repair", value: "from $190" }],
    relatedSlugs: ["car-key-replacement", "car-key-duplication", "immobilizer-programming"],
    faqs: [
      {
        question: "Should I force a key that will not turn in the ignition?",
        answer:
          "No. Forcing a binding key can worsen the damage. Stop and share the symptoms so the condition can be assessed.",
      },
      {
        question: "Does an ignition problem always require replacement?",
        answer:
          "No. The technician first checks whether the key, cylinder, steering lock, or another supported component is causing the problem and then explains the options.",
      },
    ],
  },
  {
    slug: "immobilizer-programming",
    title: "Immobilizer Programming",
    shortTitle: "Immobilizer programming",
    category: "automotive",
    summary: "Immobilizer and transponder programming for supported vehicles.",
    intro:
      "Immobilizer work is vehicle-specific and may require every available key. KeyGo confirms the platform is supported before scheduling and performs ownership checks before programming.",
    features: [
      "Supported transponder enrollment",
      "All-keys-lost programming options",
      "Coordination with replacement-key service",
    ],
    preparation: [
      "Provide the VIN and exact model details when requested",
      "Gather every available key",
      "Have photo ID and proof of ownership",
    ],
    pricing: [{ label: "Immobilizer programming", value: "Custom estimate" }],
    relatedSlugs: ["smart-key-programming", "car-key-replacement", "car-key-duplication"],
    faqs: [
      {
        question: "Is immobilizer programming available for every vehicle?",
        answer: "No. Immobilizer work is platform-specific, and KeyGo confirms supported vehicles before scheduling.",
      },
      {
        question: "Why are all available keys requested?",
        answer:
          "Some supported programming procedures can affect enrolled keys, so gathering every available key helps the technician confirm the correct process.",
      },
    ],
  },
  {
    slug: "home-lockout",
    title: "Home Lockout Service",
    shortTitle: "Home lockouts",
    category: "residential",
    summary: "Mobile residential entry with identity and address verification.",
    intro:
      "KeyGo verifies that the requester is authorized to enter the property. The technician starts with safe entry methods and discusses options before any method that could affect the lock or door.",
    features: ["Authorization check", "Non-destructive entry first", "Upfront discussion if hardware work is needed"],
    preparation: [
      "Have photo ID showing the address when possible",
      "Arrange owner or property-manager authorization if needed",
      "Describe the door and lock type",
    ],
    pricing: [{ label: "House lockout", value: "from $79" }],
    relatedSlugs: ["lock-rekeying", "deadbolt-installation", "smart-lock-installation"],
    faqs: [
      {
        question: "What authorization is needed for a home lockout?",
        answer:
          "Have photo ID and proof of residence or owner or property-manager authorization available before entry work begins.",
      },
      {
        question: "Will the lock have to be drilled?",
        answer:
          "The technician starts with safe, non-destructive methods when possible and discusses risks and costs before any method that could affect the lock or door.",
      },
    ],
  },
  {
    slug: "lock-rekeying",
    title: "Lock Rekeying",
    shortTitle: "Lock rekeying",
    category: "residential",
    summary: "Rekey compatible residential locks after a move, key loss, or access change.",
    intro:
      "Rekeying changes the pins inside a compatible lock so old keys no longer operate it. The technician checks the installed hardware, confirms which cylinders can be rekeyed, and provides the estimate before work begins.",
    features: ["Compatibility check", "New keying for supported cylinders", "Multiple-lock keying options"],
    preparation: [
      "Count the locks and keyholes to be assessed",
      "Share the lock brand if known",
      "Have property authorization available",
    ],
    pricing: [{ label: "Rekey visit", value: "from $79" }],
    relatedSlugs: ["deadbolt-installation", "home-lockout", "smart-lock-installation"],
    faqs: [
      {
        question: "What is the difference between rekeying and replacing a lock?",
        answer:
          "Rekeying changes a compatible cylinder so old keys stop working while the existing lock remains. Replacement installs different hardware.",
      },
      {
        question: "How should I prepare for a rekey estimate?",
        answer:
          "Count the locks and keyholes, note the brands when known, and confirm which property contact is authorized to approve the work.",
      },
    ],
  },
  {
    slug: "deadbolt-installation",
    title: "Deadbolt Installation",
    shortTitle: "Deadbolt installation",
    category: "residential",
    summary: "Deadbolt installation and residential door-security upgrades.",
    intro:
      "Door material, existing bore holes, alignment, and selected hardware determine the work required. KeyGo reviews the door and hardware with you and confirms any drilling before installation.",
    features: ["Existing-door assessment", "Hardware installation", "Strike and alignment check"],
    preparation: [
      "Share photos of the door and current hardware when requested",
      "Choose or discuss the desired hardware",
      "Confirm owner authorization for drilling",
    ],
    pricing: [{ label: "Deadbolt installation", value: "Custom estimate" }],
    relatedSlugs: ["lock-rekeying", "smart-lock-installation", "home-lockout"],
    faqs: [
      {
        question: "Will deadbolt installation require drilling?",
        answer:
          "It depends on the existing bore pattern, door material, and selected hardware. Any drilling is explained and authorized before it begins.",
      },
      {
        question: "Can I provide my own deadbolt?",
        answer:
          "Share the product and door details so KeyGo can check physical compatibility and confirm the installation scope.",
      },
    ],
  },
  {
    slug: "smart-lock-installation",
    title: "Smart Lock Installation",
    shortTitle: "Smart lock installation",
    category: "residential",
    summary: "Installation of compatible Wi-Fi, keypad, and Z-Wave residential locks.",
    intro:
      "Smart locks must fit the door, backset, and existing bore pattern. KeyGo checks physical compatibility, installs supported hardware, and can assist with basic manufacturer setup without claiming access to your private accounts.",
    features: [
      "Door and hardware compatibility check",
      "Physical lock installation",
      "Basic manufacturer setup assistance",
    ],
    preparation: [
      "Have the smart lock and all included parts available",
      "Confirm the door closes and latches normally",
      "Keep your phone and manufacturer account credentials private",
    ],
    pricing: [{ label: "Smart lock installation", value: "Custom estimate" }],
    relatedSlugs: ["deadbolt-installation", "lock-rekeying", "access-control"],
    faqs: [
      {
        question: "How do I know whether a smart lock fits my door?",
        answer:
          "The door thickness, backset, bore pattern, latch alignment, and selected hardware must be checked for compatibility.",
      },
      {
        question: "Does the technician need my smart-lock password?",
        answer:
          "No. Keep account credentials private. KeyGo can assist with basic manufacturer setup while you control your phone and account.",
      },
    ],
  },
  {
    slug: "commercial-locksmith",
    title: "Commercial Locksmith Service",
    shortTitle: "Commercial locksmith",
    category: "commercial",
    summary: "Mobile lock and door-hardware support for offices, retail, and other authorized business properties.",
    intro:
      "Commercial service starts with authorization and a clear scope. KeyGo can assess locks and door hardware, provide a written estimate, and coordinate invoices or a certificate of insurance when available and requested.",
    features: ["Commercial lock service", "Door-hardware assessment", "Professional invoices and COI availability"],
    preparation: [
      "Identify the authorized site contact",
      "List affected doors and hardware",
      "Share access, parking, and building rules before dispatch",
    ],
    pricing: [{ label: "Commercial service", value: "Custom quote" }],
    relatedSlugs: ["master-key-systems", "access-control", "lock-rekeying"],
    faqs: [
      {
        question: "Who can authorize commercial locksmith work?",
        answer:
          "An owner, manager, or other documented site contact must confirm authority and the affected doors before restricted work begins.",
      },
      {
        question: "Can commercial work be scoped before installation?",
        answer:
          "Yes. KeyGo can assess the locks and door hardware and confirm a written scope and estimate before work proceeds.",
      },
    ],
  },
  {
    slug: "master-key-systems",
    title: "Master Key Systems",
    shortTitle: "Master key systems",
    category: "commercial",
    summary: "Planning and service for supported commercial master-key systems.",
    intro:
      "A master-key project requires a documented access hierarchy and compatible cylinders. KeyGo reviews who should open which doors, assesses the existing hardware, and confirms the scope before keys or cylinders are changed.",
    features: ["Access-hierarchy planning", "Cylinder compatibility assessment", "Key-control handoff"],
    preparation: [
      "Prepare a door and user list",
      "Identify restricted areas",
      "Confirm who is authorized to approve the system",
    ],
    pricing: [{ label: "Master-key system", value: "Custom quote" }],
    relatedSlugs: ["commercial-locksmith", "access-control", "lock-rekeying"],
    faqs: [
      {
        question: "What information is needed to plan a master-key system?",
        answer:
          "Prepare a door list, user or role list, restricted areas, and the person authorized to approve the access hierarchy.",
      },
      {
        question: "Can every existing cylinder join one master-key system?",
        answer:
          "Not necessarily. The installed cylinders must be assessed for compatibility before a hierarchy and work scope are confirmed.",
      },
    ],
  },
  {
    slug: "access-control",
    title: "Access Control Installation",
    shortTitle: "Access control",
    category: "commercial",
    summary: "Assessment and installation planning for supported electronic access-control hardware.",
    intro:
      "Electronic access work depends on the door, power, life-safety requirements, and selected system. KeyGo assesses the opening and confirms what is within scope before installation; specialized electrical, fire, or permitting work may require other licensed trades.",
    features: [
      "Door and hardware assessment",
      "Supported keypad or reader installation",
      "Coordination with existing mechanical locks",
    ],
    preparation: [
      "Identify every controlled opening",
      "Share the selected system or desired access method",
      "Confirm building, fire, electrical, and landlord requirements",
    ],
    pricing: [{ label: "Access-control project", value: "Custom quote" }],
    relatedSlugs: ["commercial-locksmith", "master-key-systems", "smart-lock-installation"],
    faqs: [
      {
        question: "What determines whether access-control hardware is supported?",
        answer:
          "The opening, door hardware, power, life-safety requirements, building rules, and selected system all affect the supported scope.",
      },
      {
        question: "Can an access-control project require another licensed trade?",
        answer:
          "Yes. Specialized electrical, fire, or permitting work may need an appropriately licensed contractor outside the locksmith scope.",
      },
    ],
  },
] as const satisfies readonly ServicePageContent[];

export type ServiceSlug = (typeof services)[number]["slug"];

export const serviceMap: ReadonlyMap<string, ServicePageContent> = new Map(
  services.map((service) => [service.slug, service]),
);

export const serviceCategories = {
  automotive: services.filter((service) => service.category === "automotive"),
  residential: services.filter((service) => service.category === "residential"),
  commercial: services.filter((service) => service.category === "commercial"),
} as const;
