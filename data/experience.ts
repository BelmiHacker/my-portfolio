export interface ExperienceImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  images?: ExperienceImage[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Academic Event Activist",
    company: "HIMTI",
    period: "Feb 2024 — Jan 2026",
    description:
      "Planned and executed academic events for HIMTI, coordinating timelines across multiple divisions and taking part in company visits to major corporations, sharpening my organization, communication, and leadership skills.",
  },
  {
    role: "Committee Member — Company Visit 2024 at BCA",
    company: "HIMTI",
    period: "Oct 2024",
    description:
      "Committee member for HIMTI's company visit to BCA, handling facilities, coordinating with BCA representatives, and arranging participant transportation for a smooth on-site experience.",
    images: [
      {
        src: "/experience/bca-company-visit.jpg",
        alt: "HIMTI Company Visit 2024 at BCA",
        width: 1170,
        height: 689,
      },
    ],
  },
  {
    role: "Committee Member — Workshop 2024: Gen-Z AI with NVIDIA",
    company: "HIMTI",
    period: "Jul 2024 — Aug 2024",
    description:
      "Committee member for HIMTI's NVIDIA workshop on real-time object detection with PyTorch, coordinating venue logistics, permissions, and speaker support for the on-campus session.",
    images: [
      {
        src: "/experience/nvidia-company-visit.jpg",
        alt: "HIMTI Workshop 2024 company visit featuring NVIDIA",
        width: 1477,
        height: 1108,
      },
    ],
  },
];
