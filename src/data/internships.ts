export interface InternshipContribution {
  title: string;
  description: string;
}

export interface InternshipTechnology {
  name: string;
  category: string;
}

export interface Internship {
  id: string;
  slug: string;

  company: string;
  shortName: string;
  role: string;
  domain: string;

  startDate: string;
  endDate: string;
  duration: string;

  location: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  status: "completed" | "ongoing";

  logo: string;
  accent: string;

  summary: string;
  overview: string;

  highlights: readonly string[];
  contributions: readonly InternshipContribution[];
  technologies: readonly InternshipTechnology[];
  learnings: readonly string[];


}

export const INTERNSHIPS = {
  title: "Internships",

  subtitle: "Beyond the Classroom.",

  introduction:
    "Transforming academic knowledge into practical engineering experience across artificial intelligence, software and electronic systems.",

  theme: {
    primary: "#A77AFF",
    secondary: "#7650B5",
    background: "#050507",
    surface: "#101014",
    border: "#A77AFF",
  },

  experiences: [
    {
      id: "bock",
      slug: "octakaigon-bock",

      company: "Octakaigon Bock Private Limited",
      shortName: "Bock",

      role: "AI/ML Intern",
      domain: "Generative AI & Machine Learning",

      startDate: "November 2025",
      endDate: "January 2026",
      duration: "Nov 2025 – Jan 2026",

      location: "Bengaluru, Karnataka, India",
      workMode: "Hybrid",
      status: "completed",

      logo: "/images/internships/bock/bock_logo.webp",
      accent: "#A77AFF",

      summary:
        "Designed, trained and optimized generative AI models across text, image and video modalities using PyTorch and GPU acceleration.",

      overview:
        "Worked on generative artificial intelligence architectures, focusing on model development, training optimization and performance evaluation. The internship involved implementing Transformer-based language models and diffusion-based image and video generation systems.",

      highlights: [
        "Generative AI",
        "Transformer Architectures",
        "Diffusion Models",
        "Model Optimization",
      ],

      contributions: [
        {
          title: "Large Language Model Development",
          description:
            "Implemented a decoder-only Transformer language model, exploring the architecture and training of generative language systems.",
        },
        {
          title: "Image and Video Generation",
          description:
            "Developed diffusion-based generative models for image and video synthesis using PyTorch.",
        },
        {
          title: "Training and Inference Optimization",
          description:
            "Experimented with mixed-precision settings, batch sizes, model architectures and parameter scaling to improve training and inference performance.",
        },
        {
          title: "Model Evaluation and Debugging",
          description:
            "Evaluated model behavior through loss curves and generated-sample quality analysis, identifying training instabilities and investigating output failures.",
        },
      ],

      technologies: [
        {
          name: "Python",
          category: "Programming Language",
        },
        {
          name: "PyTorch",
          category: "Deep Learning Framework",
        },
        {
          name: "Transformers",
          category: "Model Architecture",
        },
        {
          name: "Large Language Models",
          category: "Generative AI",
        },
        {
          name: "Diffusion Models",
          category: "Generative Architecture",
        },
        {
          name: "GPU Acceleration",
          category: "Computing",
        },
        {
          name: "Mixed Precision",
          category: "Training Optimization",
        },
        {
          name: "Deep Learning",
          category: "Artificial Intelligence",
        },
      ],

      learnings: [
        "Transformer and attention-based architectures",
        "Generative model development",
        "Multimodal AI systems",
        "Deep learning training optimization",
        "Experiment-driven model evaluation",
        "Model debugging and troubleshooting",
      ],

  
    },

    {
      id: "schneider",
      slug: "schneider-electric",

      company: "Schneider Electric",
      shortName: "Schneider Electric",

      role: "Intern",
      domain: "Electronics Engineering",

      startDate: "January 2024",
      endDate: "April 2024",
      duration: "Jan 2024 – Apr 2024",

      location: "Mysuru, Karnataka, India",
      workMode: "On-site",
      status: "completed",

      logo: "/images/internships/schneider/schneider_logo.webp",
      accent: "#3DCD58",

      summary:
        "Gained practical electronics engineering experience through SMD soldering, electronic fault diagnosis and structured hardware troubleshooting.",

      overview:
        "Developed hands-on experience in electronics engineering through practical soldering and technical fault diagnosis. The internship strengthened my understanding of electronic systems and systematic approaches to identifying hardware problems.",

      highlights: [
        "Electronics Engineering",
        "SMD Soldering",
        "Fault Diagnosis",
        "Hardware Troubleshooting",
      ],

      contributions: [
        {
          title: "Surface-Mount Soldering",
          description:
            "Performed SMD soldering, developing practical experience in handling surface-mount electronic components.",
        },
        {
          title: "Electronic Fault Diagnosis",
          description:
            "Diagnosed technical faults in electronic systems using structured troubleshooting approaches.",
        },
        {
          title: "Root Cause Analysis",
          description:
            "Developed systematic problem-solving skills through identifying and investigating the causes of electronic system faults.",
        },
      ],

      technologies: [
        {
          name: "SMD Soldering",
          category: "Hardware Technique",
        },
        {
          name: "Electronic Systems",
          category: "Electronics",
        },
        {
          name: "Fault Diagnosis",
          category: "Troubleshooting",
        },
        {
          name: "Root Cause Analysis",
          category: "Problem Solving",
        },
        {
          name: "Hardware Troubleshooting",
          category: "Engineering",
        },
      ],

      learnings: [
        "Practical electronics engineering",
        "Surface-mount component handling",
        "Electronic fault identification",
        "Structured hardware troubleshooting",
        "Root cause analysis",
      ],

  
    },
  ] satisfies Internship[],
} as const;

/* ----------------------------------------
   Internship Helper Functions
---------------------------------------- */

export function getInternshipBySlug(
  slug: string
): Internship | undefined {
  return INTERNSHIPS.experiences.find(
    (internship) => internship.slug === slug
  );
}

export function getAllInternshipSlugs(): string[] {
  return INTERNSHIPS.experiences.map(
    (internship) => internship.slug
  );
}

export function getInternshipCount(): number {
  return INTERNSHIPS.experiences.length;
}