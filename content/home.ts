export type IconName = "users" | "book" | "bot" | "trophy";

type WhyCard = {
  icon: IconName;
  title: string;
  text: string;
  image: string;
  alt: string;
};

// TODO: replace these photos with the new orange-uniform photos
const whyCards: WhyCard[] = [
  {
    icon: "users",
    title: "Student-centred teaching",
    text: "Learning through exploration, projects and hands-on activities.",
    image: "/images/gallery/story-telling-group.webp",
    alt: "Children learning with their teacher",
  },
  {
    icon: "book",
    title: "Learning for life",
    text: "Six learning domains that build real-world skills.",
    image: "/images/gallery/photo-26.webp",
    alt: "Students in the lab",
  },
  {
    icon: "bot",
    title: "Clubs and skill labs",
    text: "Robotics, pottery, heritage, dance and more.",
    image: "/images/gallery/ganesh-clay-colourful.webp",
    alt: "Children at a clay activity",
  },
  {
    icon: "trophy",
    title: "Sports and fitness",
    text: "Rope Mallakhamb, skating, basketball, cricket and more.",
    image: "/images/gallery/sports-meet-race.webp",
    alt: "Children at the sports meet",
  },
];

export const home = {
  hero: {
    eyebrow: "CBSE-affiliated school · Kolhapur",
    title: "Little Learners, Big Dreams, Global Citizens!",
    lead: "A joyful and enriching learning environment where children are encouraged to explore, question, create and grow.",
    check: "Nurturing the Brain. Strengthening the Body. Inspiring the Soul.",
    image: "/images/hero.webp",
    imageAlt:
      "Nalanda's owl mascot dressed as a scholar, holding a book and a peacock feather",
  },
  // TODO: replace with years, students, teacher ratio and results once the school sends them
  stats: [
    { value: "3", label: "Sections: Pre-Primary, Primary and Secondary" },
    { value: "6", label: "Learning domains" },
    { value: "8", label: "Clubs and skill labs" },
    { value: "6+", label: "Sports and fitness activities" },
  ],
  whyUs: {
    eyebrow: "Why Nalanda",
    title: "Four things that set our school apart.",
    cards: whyCards,
  },
  programs: {
    eyebrow: "Programs",
    title: "One journey, three sections.",
    linkLabel: "See the full curriculum →",
  },
  campus: {
    eyebrow: "Campus",
    title: "Spaces where children learn by doing.",
    linkLabel: "Explore all facilities →",
  },
  events: {
    eyebrow: "News and events",
    title: "Coming up this term.",
    linkLabel: "All events →",
    empty: "New events will be announced soon.",
  },
  testimonials: {
    eyebrow: "Parents say",
    title: "Heard at the school gate.",
  },
};
