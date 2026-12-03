export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  links?: ProjectLink[];
}

export const projects: Project[] = [
  {
    title: "Nanti Scheduler — Smart Calendar Alarms",
    category: "iOS · Everyday utility",
    description:
      "Turns calendar events into alarms by accounting for preparation and travel time. Custom rules, quiet hours, and manual overrides run entirely on-device, backed by unit tests.",
    tags: ["Swift", "SwiftUI"],
    image: "/projects/nanti-showcase-16x9.webp",
    imageAlt: "Nanti app showcase with iPhone screens for events, calendar-aware alarms, and timing settings",
    imageFit: "contain",
    links: [
      { label: "View on the App Store", href: "https://apps.apple.com/id/app/nanti-scheduler/id6803595827" },
    ],
  },
  {
    title: "Hora — Spatial Audio for Expos",
    category: "Apple platforms · Live audio",
    description:
      "A local Wi-Fi audio system for noisy expos. Presenters stream their voices to visitors, who can see nearby speakers by direction and distance and focus on one. iPad and Mac apps support venue mapping and the audio relay.",
    tags: ["Swift", "SwiftUI", "AVFoundation"],
    image: "/projects/hora-showcase-16x9.webp",
    imageAlt: "Hora exhibition audio showcase with spatial listening app, AirPods, and key features",
    imageFit: "contain",
  },
  {
    title: "RallySnap — Tennis Highlight Capture",
    category: "iOS · On-device ML",
    description:
      "Captures tennis highlights automatically with on-device recognition of serves, forehands, and backhands, helping players save the moments that matter without manual editing.",
    tags: ["Swift", "SwiftUI", "Create ML"],
    image: "/projects/rallysnap.jpg",
    imageAlt: "RallySnap iPhone screens showing tennis clip capture and highlights",
  },
  {
    title: "GOWES — Low-Pollution Route Finder",
    category: "iOS · Route planning",
    description:
      "Ranks cycling routes by NO₂ exposure, giving riders a way to compare cleaner paths to their destination. The current coverage area is Salt Lake City, Utah.",
    tags: ["Swift", "SwiftUI", "Python"],
    image: "/projects/gowes.jpg",
    imageAlt: "GOWES iPhone screens showing cycling route recommendations and maps",
  },
  {
    title: "YAQEEN — Halal Food Navigation",
    category: "iOS · Food discovery",
    description:
      "Helps Indonesian Muslims find nearby halal restaurants and understand unfamiliar menus before they order.",
    tags: ["Swift", "SwiftUI", "Python"],
    image: "/projects/yaqeen.jpg",
    imageAlt: "YAQEEN iPhone screens showing restaurant details and menu analysis",
  },
  {
    title: "Belmiro — Desktop Pet",
    category: "macOS · Interactive companion",
    description:
      "A playful macOS companion that wanders the desktop, reacts to commands, and doubles as a timer. Its unexpected behaviors give the project a personality of its own.",
    tags: ["Swift", "SwiftUI"],
    image: "/projects/belmiro-pet.jpg",
    imageAlt: "Belmiro desktop pet interactions shown across macOS screenshots",
  },
];
