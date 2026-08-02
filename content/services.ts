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
    preparation: ["Have photo ID available", "Have registration, title, or other ownership proof", "Share the vehicle year, make, model, and exact location"],
    pricing: [{ label: "Car lockout", value: "from $79" }],
    relatedSlugs: ["car-key-replacement", "car-key-duplication", "ignition-repair"],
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
    preparation: ["Provide the VIN when requested", "Have photo ID and ownership proof", "Describe whether the vehicle uses a blade, remote, or proximity key"],
    pricing: [{ label: "All car keys lost", value: "from $120" }],
    relatedSlugs: ["car-key-duplication", "smart-key-programming", "immobilizer-programming"],
  },
  {
    slug: "car-key-duplication",
    title: "Car Key Duplication",
    shortTitle: "Car key duplication",
    category: "automotive",
    summary: "Duplicate vehicle keys and remotes for supported makes and models.",
    intro:
      "A working key can simplify duplication, but the exact process still depends on the vehicle and transponder system. KeyGo confirms compatibility and the estimate before cutting or programming begins.",
    features: ["Blade-key duplication", "Transponder-key options", "Remote and proximity-key options for supported vehicles"],
    preparation: ["Bring the working key if available", "Share the year, make, and model", "Ask whether the quoted price includes programming"],
    pricing: [{ label: "Car key duplicate", value: "from $120" }],
    relatedSlugs: ["car-key-replacement", "smart-key-programming", "immobilizer-programming"],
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
    preparation: ["Provide the exact vehicle year, make, and model", "Keep every available key with the vehicle", "Have photo ID and ownership proof"],
    pricing: [{ label: "Smart or proximity key", value: "from $120" }],
    relatedSlugs: ["immobilizer-programming", "car-key-replacement", "car-key-duplication"],
  },
  {
    slug: "ignition-repair",
    title: "Ignition Repair",
    shortTitle: "Ignition repair",
    category: "automotive",
    summary: "Diagnosis and repair options for supported mechanical ignition problems.",
    intro:
      "A key that will not turn can be caused by the key, cylinder, steering lock, or another vehicle system. The technician diagnoses the condition first and confirms the repair plan before replacing parts.",
    features: ["Ignition-cylinder diagnosis", "Repair or replacement options when supported", "Key cutting coordinated with the repair"],
    preparation: ["Do not force a key that is binding", "Share symptoms and any recent key damage", "Have ownership documents ready"],
    pricing: [{ label: "Ignition repair", value: "from $190" }],
    relatedSlugs: ["car-key-replacement", "car-key-duplication", "immobilizer-programming"],
  },
  {
    slug: "immobilizer-programming",
    title: "Immobilizer Programming",
    shortTitle: "Immobilizer programming",
    category: "automotive",
    summary: "Immobilizer and transponder programming for supported vehicles.",
    intro:
      "Immobilizer work is vehicle-specific and may require every available key. KeyGo confirms the platform is supported before scheduling and performs ownership checks before programming.",
    features: ["Supported transponder enrollment", "All-keys-lost programming options", "Coordination with replacement-key service"],
    preparation: ["Provide the VIN and exact model details when requested", "Gather every available key", "Have photo ID and proof of ownership"],
    pricing: [{ label: "Immobilizer programming", value: "Custom estimate" }],
    relatedSlugs: ["smart-key-programming", "car-key-replacement", "car-key-duplication"],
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
    preparation: ["Have photo ID showing the address when possible", "Arrange owner or property-manager authorization if needed", "Describe the door and lock type"],
    pricing: [{ label: "House lockout", value: "from $79" }],
    relatedSlugs: ["lock-rekeying", "deadbolt-installation", "smart-lock-installation"],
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
    preparation: ["Count the locks and keyholes to be assessed", "Share the lock brand if known", "Have property authorization available"],
    pricing: [{ label: "Rekey visit", value: "from $79" }],
    relatedSlugs: ["deadbolt-installation", "home-lockout", "smart-lock-installation"],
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
    preparation: ["Share photos of the door and current hardware when requested", "Choose or discuss the desired hardware", "Confirm owner authorization for drilling"],
    pricing: [{ label: "Deadbolt installation", value: "Custom estimate" }],
    relatedSlugs: ["lock-rekeying", "smart-lock-installation", "home-lockout"],
  },
  {
    slug: "smart-lock-installation",
    title: "Smart Lock Installation",
    shortTitle: "Smart lock installation",
    category: "residential",
    summary: "Installation of compatible Wi-Fi, keypad, and Z-Wave residential locks.",
    intro:
      "Smart locks must fit the door, backset, and existing bore pattern. KeyGo checks physical compatibility, installs supported hardware, and can assist with basic manufacturer setup without claiming access to your private accounts.",
    features: ["Door and hardware compatibility check", "Physical lock installation", "Basic manufacturer setup assistance"],
    preparation: ["Have the smart lock and all included parts available", "Confirm the door closes and latches normally", "Keep your phone and manufacturer account credentials private"],
    pricing: [{ label: "Smart lock installation", value: "Custom estimate" }],
    relatedSlugs: ["deadbolt-installation", "lock-rekeying", "access-control"],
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
    preparation: ["Identify the authorized site contact", "List affected doors and hardware", "Share access, parking, and building rules before dispatch"],
    pricing: [{ label: "Commercial service", value: "Custom quote" }],
    relatedSlugs: ["master-key-systems", "access-control", "lock-rekeying"],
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
    preparation: ["Prepare a door and user list", "Identify restricted areas", "Confirm who is authorized to approve the system"],
    pricing: [{ label: "Master-key system", value: "Custom quote" }],
    relatedSlugs: ["commercial-locksmith", "access-control", "lock-rekeying"],
  },
  {
    slug: "access-control",
    title: "Access Control Installation",
    shortTitle: "Access control",
    category: "commercial",
    summary: "Assessment and installation planning for supported electronic access-control hardware.",
    intro:
      "Electronic access work depends on the door, power, life-safety requirements, and selected system. KeyGo assesses the opening and confirms what is within scope before installation; specialized electrical, fire, or permitting work may require other licensed trades.",
    features: ["Door and hardware assessment", "Supported keypad or reader installation", "Coordination with existing mechanical locks"],
    preparation: ["Identify every controlled opening", "Share the selected system or desired access method", "Confirm building, fire, electrical, and landlord requirements"],
    pricing: [{ label: "Access-control project", value: "Custom quote" }],
    relatedSlugs: ["commercial-locksmith", "master-key-systems", "smart-lock-installation"],
  },
] as const satisfies readonly ServicePageContent[];

export type ServiceSlug = (typeof services)[number]["slug"];

export const serviceMap: ReadonlyMap<string, ServicePageContent> = new Map(services.map((service) => [service.slug, service]));

export const serviceCategories = {
  automotive: services.filter((service) => service.category === "automotive"),
  residential: services.filter((service) => service.category === "residential"),
  commercial: services.filter((service) => service.category === "commercial"),
} as const;
