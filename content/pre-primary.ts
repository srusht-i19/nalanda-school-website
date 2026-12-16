// Add a photo by writing its path in `image`, for example
// image: "/images/gallery/free-play.webp". Items without an image are hidden.
export const prePrimary = {
  routine: {
    eyebrow: "A day at Nalanda",
    title: "Our Daily Routine",
    text: "Every day follows a joyful rhythm of free play, a fruit break, meditation and positive affirmations. These simple routines build independence, calm and confidence in young learners.",
    items: [
      { label: "Free Play", image: "" },
      { label: "Fruit Break", image: "/images/gallery/fruit-break-4.webp" },
      {
        label: "Circle Time",
        image: "/images/gallery/fruit-break-circle.webp",
      },
      { label: "Meditation", image: "/images/gallery/meditation-3.webp" },
      { label: "Affirmation", image: "" },
    ],
  },

  // Only AI-generated photographs for the studios
  studios: {
    eyebrow: "Our five studios",
    title: "Our Five Studios",
    items: [
      { label: "Vaani – Language Studio", image: "" },
      { label: "Bodh – Mathematical Thinking Studio", image: "" },
      { label: "Anubhav – Experiential Learning Studio", image: "" },
      { label: "Kalpana – Storytelling and Imagination Studio", image: "" },
      { label: "Srijan – Art and Craft Studio", image: "" },
    ],
  },

  learning: {
    eyebrow: "Learning and exploration",
    title: "Learning and Exploration",
    items: [
      { label: "Theme", image: "" },
      { label: "Culmination", image: "" },
      { label: "Activities", image: "" },
      { label: "Brain Games", image: "" },
      { label: "Field Visit", image: "" },
      { label: "Value Education", image: "" },
    ],
  },

  physical: {
    eyebrow: "Physical development",
    title: "Physical Development",
    // TODO: confirm with the school that it may name Sporty Beans
    text: "Children build strength, coordination and teamwork through sports, dance and active outdoor play. Our Sporty Beans programme introduces the fundamentals of popular ball sports in a fun, non-competitive way.",
    items: [
      { label: "Sports", image: "/images/gallery/hula-hoop.webp" },
      { label: "Yoga and stretching", image: "/images/gallery/yoga-4.webp" },
      {
        label: "Sports Meet",
        image: "/images/gallery/sport-day-inaguration-5.webp",
      },
      { label: "Sporty Beans", image: "" },
      { label: "Rope Mallakhamb", image: "" },
    ],
  },

  dance: {
    eyebrow: "Dance",
    title: "Dance",
    items: [
      { label: "Dance 1", image: "" },
      { label: "Dance 2", image: "" },
    ],
  },

  events: {
    eyebrow: "Events and celebrations",
    title: "Events and Celebrations",
    items: [
      { label: "Grandparents' Day", image: "" },
      { label: "Graduation Day", image: "" },
    ],
  },

  homeSchool: {
    eyebrow: "Home–school partnership",
    title: "Home–School Partnership",
    lead: "A strong partnership between home and school is fundamental to a child's holistic development.",
    items: [
      {
        title: "Class Compass",
        text: "Class Compass gives parents clear insight into the learning goals and outcomes, so children can revisit and practise at home what they learned at school.",
      },
    ],
  },
};
