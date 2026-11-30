export const school = {
  name: "The Nalanda Campus",
  city: "Kolhapur",
  fullName: "FIA – The Nalanda Campus",
  heroLine: "Little Learners, Big Dreams, Global Citizens!",
  tagline: "Where Learning Blossoms and Every Child Shines",
  motto: "Nurturing the Brain. Strengthening the Body. Inspiring the Soul.",
  session: "2027–28",

  phone: "+91 95799 23959",
  phone2: "+91 93095 18141",
  email: "fortianagalapark@gmail.com",
  email2: "nalandainfo2022@gmail.com", // TODO: confirm which email is the main one
  address: {
    line1: "Zilla Parishad Rd, Nagalapark, Kolhapur, Maharashtra 416003",
    city: "Kolhapur",
    state: "Maharashtra",
    pin: "416003",
  },
  hours: [
    { days: "Monday to Friday", time: "8:30 AM – 4:00 PM" },
    { days: "Saturday", time: "8:30 AM – 2:00 PM" },
  ],
  schoolHours: [
    { days: "Monday to Friday", time: "9:00 AM – 3:15 PM" },
    { days: "1st and 3rd Saturday", time: "9:00 AM – 12:50 PM" },
    { days: "2nd and 4th Saturday", time: "Holiday" },
  ],
  social: [
    { label: "Facebook", href: "https://www.facebook.com/share/1CRyeM8WNk/" },
    {
      label: "Instagram",
      href: "https://www.instagram.com/thenalandaschool?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==",
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@thenalandaschool?si=GqKt3mv6MDG5LnhA",
    },
  ],
  nav: [
    { label: "About", href: "/about" },
    { label: "Academics", href: "/academics" },
    { label: "Admissions", href: "/admissions" },
    { label: "Campus", href: "/campus" },
    { label: "Gallery", href: "/gallery" },
    { label: "News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
};

export const phoneHref = `tel:${school.phone.replace(/[^+\d]/g, "")}`;
export const emailHref = `mailto:${school.email}`;
