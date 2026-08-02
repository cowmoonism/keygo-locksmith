import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KeyGo Locksmith Service",
    short_name: "KeyGo",
    description: "Mobile locksmith service for vehicles, homes, and businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafbfc",
    theme_color: "#16a34a",
    icons: [{ src: "/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  };
}
