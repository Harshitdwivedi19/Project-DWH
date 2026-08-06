import {
  Search,
  ClipboardList,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  BarChart3,
} from "lucide-react";

export const journeyData = [
  {
    id: 1,
    step: "STEP 01",
    title: "Discovery",
    icon: Search,
    description:
      "We understand your business, objectives, users and technical requirements before beginning development.",
    points: [
      "Requirement Gathering",
      "Business Analysis",
      "Technical Consultation",
    ],
  },
  {
    id: 2,
    step: "STEP 02",
    title: "Strategy",
    icon: ClipboardList,
    description:
      "We create the roadmap and define the best technical approach.",
    points: [
      "Solution Architecture",
      "Project Roadmap",
      "Technology Selection",
    ],
  },
  {
    id: 3,
    step: "STEP 03",
    title: "Design",
    icon: Palette,
    description:
      "Beautiful interfaces are designed around your users.",
    points: [
      "Wireframes",
      "UI Design",
      "User Experience",
    ],
  },
  {
    id: 4,
    step: "STEP 04",
    title: "Development",
    icon: Code2,
    description:
      "We build fast, scalable and secure software.",
    points: [
      "Frontend",
      "Backend",
      "API Development",
    ],
  },
  {
    id: 5,
    step: "STEP 05",
    title: "Testing",
    icon: ShieldCheck,
    description:
      "Every feature is tested before launch.",
    points: [
      "QA Testing",
      "Bug Fixing",
      "Performance Testing",
    ],
  },
  {
    id: 6,
    step: "STEP 06",
    title: "Deployment",
    icon: Rocket,
    description:
      "We deploy your product to production securely.",
    points: [
      "Cloud Deployment",
      "Monitoring",
      "Production Release",
    ],
  },
  {
    id: 7,
    step: "STEP 07",
    title: "Success",
    icon: BarChart3,
    description:
      "We continue helping your business grow.",
    points: [
      "Analytics",
      "Optimization",
      "Support",
    ],
  },
];