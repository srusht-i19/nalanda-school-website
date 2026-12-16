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
      { label: "School facade", image: `${g}building-facade.webp` },
      { label: "Main entrance", image: `${g}main-entrance.webp` },
      { label: "Reception area", image: "" },
      { label: "Admission office", image: "" },
    ],
  },
  {
    id: "campus",
    eyebrow: "Around the school",
    title: "Spaces to Learn and Play",
    items: [
      { label: "Welcome wall", image: `${g}welcome-mural.webp` },
      { label: "School signboard", image: `${g}school-signboard.webp` },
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
      { label: "IT lab", image: `${g}computer-lab-3.webp` },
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
      { label: "Assembly hall", image: `${g}assembly-hall.webp` },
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
    ],
  },
  {
    id: "activities",
    eyebrow: "Clubs and skill lab",
    title: "Pottery, Workshops and Indoor Games",
    items: [
      { label: "Pottery", image: `${g}pottery-1.webp` },
      { label: "Warli wall art", image: `${g}warli-art.webp` },
      { label: "Student artwork", image: `${g}art-display.webp` },
      { label: "Carpentry workshop", image: `${g}carpentry.webp` },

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
      { label: "Bus at the school gate", image: `${g}school-bus-gate.webp` },
      { label: "Safe drop-off", image: `${g}transport-2.webp` },
    ],
  },
];
