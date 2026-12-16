export const aboutExtra = {
  visionMission: {
    eyebrow: "Vision and mission",
    title: "Our Vision and Mission",
    visionTitle: "Our Vision",
    vision: [
      // TODO: the printed page reads "where education goes flourish". Confirm the exact wording.
      "At Nalanda, we dream of a world where education goes flourish in a nurturing environment that balances intellect, physical health, and emotional well-being. Our vision is to create confident thinkers, compassionate leaders, creative innovators, and ethical individuals who contribute positively to society. Through experiential learning, strong values, and meaningful relationships, we strive to prepare students not only for academic success but also for a fulfilling and purposeful life.",
      "At The Nalanda Campus, we aspire to inspire young minds to think independently, act responsibly, embrace diversity, and face future challenges with courage, resilience, and integrity.",
    ],
    missionTitle: "Our Mission",
    // TODO: confirm "Grade 12" (the earlier Word file said Grade 10)
    mission: [
      "Our mission is simple yet profound: to revolutionize early childhood and Grade 12 education through an engaging, activity-based curriculum that stimulates the brain, strengthens the body, and nurtures the soul. We are committed to providing a safe, inclusive, and inspiring learning environment where every child is encouraged to explore, question, create, and grow. Through innovative teaching practices, experiential learning, and strong value-based education, we strive to develop confident learners, critical thinkers, and compassionate individuals.",
      "At The Nalanda Campus, we nurture young minds to become lifelong learners, responsible citizens, and future leaders who contribute positively to society and make a meaningful difference in the world.",
    ],
  },

  philosophy: {
    eyebrow: "Our philosophy",
    title: "Brain, Body and Soul",
    // TODO: replace with the Brain, Body and Soul image (AI-generated or from the school)
    image: "/images/hero.webp",
    imageAlt: "An illustration representing Brain, Body and Soul",
    lines: [
      "True education goes beyond academics.",
      "Our Brain–Body–Soul philosophy nurtures the intellect, the physique and the inner self of every child.",
      "One child, one holistic journey.",
    ],
    pillars: [
      { title: "Brain", tagline: "To Think, Explore, and Understand" },
      { title: "Body", tagline: "To Move, Play, and Grow" },
      { title: "Soul", tagline: "To Feel, Express, and Connect" },
    ],
  },

  panchakosha: {
    eyebrow: "Panchakosha-inspired approach",
    title: "The Five Dimensions of Holistic Development",
    items: [
      { name: "Annamaya", theme: "Skills and Knowledge" },
      { name: "Pranamaya", theme: "Values and Discipline" },
      { name: "Manomaya", theme: "Emotions and Beliefs | Mind and Intellect" },
      { name: "Vijnanamaya", theme: "Identity and Purpose" },
      {
        name: "Anandamaya",
        theme: "Environment and Behaviour | Heart and Spirit",
      },
    ],
  },

  // TODO: add the awards and achievements list from the school
  recognition: {
    eyebrow: "Recognition",
    title: "Our Recognition",
    intro: "Nalanda Group of Schools, Kolhapur, was honoured with the ",
    award: "Best Philosophy-Driven School in Maharashtra",
    outro:
      " award for its commitment to the holistic development of every child.",
    highlights: [
      "Global Education Excellence Awards 2026",
      "21 February 2026",
      "India International Centre, New Delhi",
      "Organised by My Brand Better",
    ],
    image: "/images/gallery/certificate-jpg.webp",
    imageAlt:
      "The Best Philosophy-Driven School in Maharashtra trophy and framed certificate from the Global Education Excellence Awards 2026",
    achievements: [] as string[],
  },
};
