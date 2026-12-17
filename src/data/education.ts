export interface Institution {
  id: string;
  name: string;
  shortName: string;
  qualification: string;
  specialization: string;
  startYear: number;
  endYear: number;
  status: "pursuing" | "completed";
  location: string;
  description: string;
  logo: string;
  focusAreas: readonly string[];
}

export const EDUCATION = {
  title: "Education",

  subtitle: "From Electronics to Artificial Intelligence.",

  introduction:
    "Building a multidisciplinary engineering foundation across hardware, software and intelligent systems.",

  theme: {
    primary: "#E6C88B",
    secondary: "#C9A46B",
    background: "#050507",
    surface: "#101014",
    border: "#E6C88B",
  },

  institutions: [
    {
      id: "nie",
      name: "The National Institute of Engineering",
      shortName: "NIE",

      qualification: "Bachelor of Engineering",
      specialization: "Artificial Intelligence & Machine Learning",

      startYear: 2024,
      endYear: 2027,
      status: "pursuing",

      location: "Mysuru, Karnataka, India",

      description:
        "Developing expertise in artificial intelligence, machine learning and software engineering, with an interest in building intelligent systems and solving real-world problems.",

      logo: "/images/education/nie/nie_logo.webp",

      focusAreas: [
        "Artificial Intelligence",
        "Machine Learning",
        "Software Engineering",
        "Intelligent Systems",
      ],
    },

    {
      id: "jss",
      name: "JSS Polytechnic",
      shortName: "JSS",

      qualification: "Diploma",
      specialization: "Electronics & Communication Engineering",

      startYear: 2021,
      endYear: 2024,
      status: "completed",

      location: "Mysuru, Karnataka, India",

      description:
        "Established a foundation in electronics and communication engineering, developing an understanding of hardware systems, electronic circuits and engineering principles.",

      logo: "/images/education/jss/jss_logo.webp",

      focusAreas: [
        "Electronics",
        "Communication Systems",
        "Embedded Systems",
        "Digital Electronics",
      ],
    },
  ] satisfies Institution[],

  evolution: {
    title: "My Engineering Evolution",

    description:
      "Connecting the physical world of electronics with the intelligence of modern software.",

    stages: [
      {
        id: "electronics",
        title: "Electronics",
        subtitle: "Hardware Foundation",
        color: "#C9A46B",
      },
      {
        id: "embedded",
        title: "Embedded Systems",
        subtitle: "Hardware Meets Software",
        color: "#D4B77D",
      },
      {
        id: "software",
        title: "Software Engineering",
        subtitle: "Building Digital Systems",
        color: "#E6C88B",
      },
      {
        id: "intelligence",
        title: "Artificial Intelligence",
        subtitle: "Building Intelligent Systems",
        color: "#F5E6C8",
      },
    ],
  },
} as const;