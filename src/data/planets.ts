import type { PlanetConfig } from "../types/planet";

export const PLANETS: PlanetConfig[] = [
  {
    id: "about",
    name: "About Me",
    description: "Discover who I am and my journey.",
    route: "/about",

    radius: 1.65,
    position: [-5, -4, 14],

    color: "#B96D42",
    atmosphereColor: "#E89A56",

    rotationSpeed: 0.12,
    roughness: 0.95,
    metalness: 0.05,
    axialTilt: 0.12,
  },

  {
    id: "location",
    name: "Location",
    description: "Explore where my journey begins.",
    route: "/location",

    radius: 1.8,
    position: [13, 2, 5],

    color: "#2468B4",
    atmosphereColor: "#66BFFF",

    rotationSpeed: 0.10,
    roughness: 0.75,
    metalness: 0.05,
    axialTilt: 0.41,
  },

  {
    id: "education",
    name: "Education",
    description: "Explore my academic journey.",
    route: "/education",

    radius: 2.0,
    position: [15, 8, -13],

    color: "#C9A46B",
    atmosphereColor: "#E6C88B",

    rotationSpeed: 0.08,
    roughness: 0.85,
    metalness: 0.05,
    axialTilt: 0.47,
  },

  {
    id: "internships",
    name: "Internships",
    description: "Discover my professional learning journey.",
    route: "/internships",

    radius: 1.4,
    position: [-7, 12, -18],

    color: "#7650B5",
    atmosphereColor: "#A77AFF",

    rotationSpeed: 0.14,
    roughness: 0.65,
    metalness: 0.25,
    axialTilt: 0.18,
  },

  {
    id: "projects",
    name: "Projects",
    description: "Enter a universe of ideas and innovations.",
    route: "/projects",

    radius: 2.1,
    position: [7, -7, -5],

    color: "#752819",
    atmosphereColor: "#FF541F",

    rotationSpeed: 0.09,
    roughness: 0.9,
    metalness: 0.15,
    axialTilt: 0.22,
  },

  {
    id: "skills",
    name: "skills",
    description: "Explore my technical skills, technologies, and expertise",
    route: "/skills",

    radius: 1.6,
    position: [15, -8, 13],

    color: "#245F9C",
    atmosphereColor: "#38BDF8",

    rotationSpeed: 0.11,
    roughness: 0.55,
    metalness: 0.3,
    axialTilt: 0.16,
  },

  {
    id: "contact",
    name: "Contact",
    description: "Establish a connection across the universe.",
    route: "/contact",

    radius: 1.15,
    position: [26, 0, -8],

    color: "#30343F",
    atmosphereColor: "#C0D4E8",

    rotationSpeed: 0.07,
    roughness: 0.7,
    metalness: 0.4,
    axialTilt: 0.08,
  },
];