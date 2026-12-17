export const LOCATION = {
  city: "Mysore",
  officialName: "Mysuru",
  state: "Karnataka",
  country: "India",

  title: "The Royal City",
  tagline: "My Home. My Pride.",

  coordinates: {
    latitude: 12.2958,
    longitude: 76.6394,
  },

  introduction:
    "Where royal heritage, timeless architecture, and vibrant traditions come together.",

  theme: {
    primary: "#D4AF37",
    secondary: "#F5E6C8",
    amber: "#E8A33D",
    background: "#050505",
    surface: "#10100E",
  },

  images: {
    palace: {
      primary: "/images/mysore/palace/palace_1.png",
      secondary: "/images/mysore/palace/palace_2.png",
      tertiary: "/images/mysore/palace/palace_3.png",
    },

    chamundi:
      "/images/mysore/chamundi/chamundi_1.png",

    dasara:
      "/images/mysore/dasara/dasara_1.png",
  },

  landmarks: [
    {
      id: "palace",
      name: "Mysore Palace",
      subtitle: "The Heart of Royal Heritage",
      description:
        "An iconic symbol of Mysore's royal legacy, celebrated for its magnificent architecture and spectacular golden illumination.",
      image: "/images/mysore/palace/palace_1.png",
      accent: "#D4AF37",
    },

    {
      id: "chamundi",
      name: "Chamundi Hills",
      subtitle: "Above the Royal City",
      description:
        "A spiritual and scenic landmark overlooking Mysore, offering panoramic views of the city and its surrounding landscape.",
      image: "/images/mysore/chamundi/chamundi_1.png",
      accent: "#86A789",
    },

    {
      id: "dasara",
      name: "Mysore Dasara",
      subtitle: "A Celebration of Heritage",
      description:
        "A grand celebration of Karnataka's cultural traditions, royal history, and festive spirit.",
      image: "/images/mysore/dasara/dasara_1.png",
      accent: "#E8A33D",
    },
  ],

  personalConnection: {
    heading: "The Place I Call Home",
    description:
      "Mysore is more than just my hometown. Its heritage, culture, and timeless beauty are a source of pride and an integral part of my identity.",
  },
} as const;