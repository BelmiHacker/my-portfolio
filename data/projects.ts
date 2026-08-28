export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageFit?: "cover" | "contain"; // "contain" for square logos that would crop badly in a 16:9 card
  links?: ProjectLink[]; // omit until you have real links — the card shows "Add a project link" instead
}

export const projects: Project[] = [
  {
    title: "Nanti — Smart Calendar Alarms",
    description:
      "A smart iOS alarm app that schedules alarms automatically from your calendar events, working out preparation and travel time on its own. It ships with a custom rules system that matches on calendar, title, or location, plus quiet hours and per-event manual overrides. Everything stays on-device with no backend, built on a protocol-oriented architecture backed by a solid unit test suite.",
    tags: ["Swift", "SwiftUI"],
    image: "/projects/nanti.png",
    imageFit: "contain",
  },
  {
    title: "Belmiro — Desktop Pet",
    description:
      "A macOS desktop companion built to chase away boredom and loneliness with mischievous, absurd, playful behavior. He strolls around, sings, grows a beard, chases beer, doubles as a timer, responds to commands, poops when ignored, and clones himself if left unchecked.",
    tags: ["Swift", "SwiftUI"],
    image: "/projects/belmiro-pet.jpg",
  },
  {
    title: "RallySnap — Tennis Highlight Capture",
    description:
      "An iOS app that clips tennis gameplay automatically, using on-device machine learning to recognise strokes like serves, backhands, and forehands so players can capture their highlights without editing.",
    tags: ["Swift", "SwiftUI", "Create ML"],
    image: "/projects/rallysnap.jpg",
  },
  {
    title: "YAQEEN — Halal Food Navigation",
    description:
      "A navigation app helping Indonesian Muslims confidently find halal restaurants nearby and understand unfamiliar menus before they order.",
    tags: ["Swift", "SwiftUI", "Python"],
    image: "/projects/yaqeen.jpg",
  },
  {
    title: "GOWES — Low-Pollution Route Finder",
    description:
      "A cycling companion that ranks routes by NO₂ exposure so riders can pick the cleanest way to their destination. Currently covers Salt Lake City, Utah.",
    tags: ["Swift", "SwiftUI", "Python"],
    image: "/projects/gowes.jpg",
  },
  {
    title: "VKellog — Cereal Product Website",
    description:
      "A multi-page website for a fictional cereal brand, covering the homepage, product catalog, recipe pages, and brand story, designed and built solo from layout to code.",
    tags: ["HTML", "CSS", "JavaScript", "Figma"],
    image: "/projects/vkellog.png",
    links: [
      { label: "GitHub", href: "https://github.com/BelmiHacker/Vkellog-Website" },
      {
        label: "Figma",
        href: "https://www.figma.com/design/npUqGpwcS8GzGiClYdd0P5/HCI-LAB-VKELOGG---Belmiro-Kayru-Wibisono-Bahwono---2702268933?node-id=0-1&t=4x4puJ1grwxA9blN-1",
      },
    ],
  },
  {
    title: "Bonera — Indonesian Culinary Exploration",
    description:
      "A Figma prototype helping people explore traditional Indonesian foods by region, with island-based navigation and localized recipe pages.",
    tags: ["Figma"],
    image: "/projects/bonera.png",
    links: [
      {
        label: "Figma",
        href: "https://www.figma.com/design/sFssaO6TXaCnnW4zw3TLUI/HCI-Makanan-Nusantara?node-id=0-1&t=1RXmDprEIBfqRuQo-1",
      },
    ],
  },
  {
    title: "AFIF — Assistant for Interactive Friendship",
    description:
      "An empathetic AI chatbot offering companionship through real-time text and voice conversation, built with a custom Tkinter UI and the Gemini API.",
    tags: ["Python", "Tkinter", "Gemini API"],
    image: "/projects/afif.png",
  },
  {
    title: "Video Call Study",
    description:
      "An online tutoring platform connecting students and tutors through live video sessions, with scheduling, secure payments, and real-time messaging.",
    tags: ["React", "Node.js", "PostgreSQL", "WebSocket"],
    image: "/projects/video-call-study.png",
  },
];
