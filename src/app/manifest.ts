import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "upmeds.in Field Marketing App",
    short_name: "upmeds Field",
    description:
      "Field marketing app for daily medical store & hospital visits, dukan photo capture, and referral tracking.",
    start_url: "/marketing",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#0f766e",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
