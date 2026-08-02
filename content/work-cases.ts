import type { WorkCase } from "./types";

export const workCases = [
  {
    title: "Smart Key Replacement",
    description:
      "The owner-provided project record describes an all-keys-lost 2020 BMW service with on-site key cutting and immobilizer programming.",
    image: "/works/bmw-key.webp",
    imageAlt: "BMW smart key held beside the vehicle console",
    width: 720,
    height: 960,
    tags: ["Automotive", "Key programming"],
  },
  {
    title: "Home Rekeying After a Move",
    description:
      "The owner-provided project record describes five Everett deadbolts rekeyed for new homeowners with a new set of keys supplied.",
    image: "/works/rekey.webp",
    imageAlt: "Residential deadbolt being rekeyed with locksmith tools",
    width: 960,
    height: 720,
    tags: ["Residential", "Rekeying"],
  },
  {
    title: "Ignition Cylinder Repair",
    description:
      "The owner-provided project record describes diagnosis, ignition-cylinder repair, and new keys for a 2015 Ford F-150.",
    image: "/works/ignition.webp",
    imageAlt: "Vehicle ignition cylinder and key during repair",
    width: 720,
    height: 960,
    tags: ["Automotive", "Repair"],
  },
] as const satisfies readonly WorkCase[];
