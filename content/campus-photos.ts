export type PhotoItem = { label: string; image: string };
export type PhotoGroup = {
  id: string;
  eyebrow: string;
  title: string;
  items: PhotoItem[];
};

const g = "/images/gallery/";

export const campusPhotos: PhotoGroup[] = [
  {
    id: "building",
    eyebrow: "Our campus",
    title: "Building and Entry",
    items: [
      { label: "School building", image: `${g}school-building.webp` },
      { label: "Main entrance and school gate", image: "" },
      { label: "Reception area", image: "" },
      { label: "Admission office", image: "" },
    ],
  },
  {
    id: "campus",
    eyebrow: "Around the school",
    title: "Spaces to Learn and Play",
    items: [
      { label: "Classrooms", image: "" },
      { label: "Library", image: "" },
      { label: "Art room", image: "" },
      { label: "Cricket ground", image: "" },
      { label: "Playground", image: "" },
      { label: "Basketball", image: `${g}sports-basketball.webp` },
    ],
  },
  {
    id: "labs",
    eyebrow: "Labs",
    title: "Computer, Robotics and Science Labs",
    items: [
      { label: "Computer lab", image: `${g}computer-lab.webp` },
      { label: "Computer lab guidance", image: `${g}computer-lab-2.webp` },
      { label: "Robotics lab", image: `${g}robotics-1.webp` },
      { label: "Robotics projects", image: `${g}robotics-3.webp` },
      { label: "Robotics lab class", image: `${g}robotics-4.webp` },
      { label: "Science lab", image: `${g}science-lab-1.webp` },
    ],
  },
  {
    id: "routine",
    eyebrow: "Daily routine",
    title: "Fruit Break, Free Play and Circle Time",
    items: [
      { label: "Fruit break", image: `${g}fruit-break-4.webp` },
      { label: "Fruit break circle", image: `${g}fruit-break-circle.webp` },
      { label: "Free play", image: "" },
      { label: "Circle time", image: "" },
    ],
  },
  {
    id: "soul-room",
    eyebrow: "Soul Room",
    title: "Meditation, Yoga and Mindfulness",
    items: [
      { label: "Meditation", image: `${g}meditation-3.webp` },
      { label: "Soul Room yoga", image: `${g}soul-room-yoga.webp` },
      { label: "Soul Room stretch", image: `${g}yoga-4.webp` },
      { label: "Mindful moments", image: `${g}meditation-2.webp` },
    ],
  },
  {
    id: "activities",
    eyebrow: "Clubs and skill lab",
    title: "Pottery, Workshops and Indoor Games",
    items: [
      { label: "Pottery", image: `${g}pottery-1.webp` },
      { label: "Pottery wheel", image: `${g}pottery-2.webp` },
      { label: "Pottery class", image: `${g}pottery-3.webp` },
      { label: "Carpentry workshop", image: `${g}carpentry.webp` },
      { label: "Carpentry", image: `${g}carpentry-2.webp` },
      { label: "Chess", image: `${g}chess-2.webp` },
      { label: "Carrom", image: `${g}indoor-games-carrom.webp` },
    ],
  },
  {
    id: "sports",
    eyebrow: "Sports and fitness",
    title: "Sports and Fitness",
    items: [
      { label: "Rope mallakhamb", image: "" },
      { label: "Sporty Beans", image: "" },
    ],
  },
  {
    id: "transport",
    eyebrow: "Transport",
    title: "School Transport",
    items: [
      { label: "School bus", image: `${g}transport.webp` },
      { label: "Safe drop-off", image: `${g}transport-2.webp` },
    ],
  },
];
