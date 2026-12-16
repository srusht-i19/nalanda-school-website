export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  relation: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "FIA gave my daughter a mid-term admission and shaped her into a multi-skilled student with values and respect for elders. Years of continuous effort by the teachers became 97.8% in her 10th board exams.",
    name: "Mrs. Deepali Rahul Ganbawale",
    relation: "Parent, Grade 10",
  },
  {
    id: "t2",
    quote:
      "I am very happy with my son's overall development. The teachers are caring and patient, give personal attention to every child, and his confidence and communication have improved greatly.",
    name: "Adv. Alfaz Shaikh",
    relation: "Parent, Grade 1",
  },
  {
    id: "t3",
    quote:
      "A pleasant ambience and a positive environment to learn and grow. The teachers are helpful and supportive, and the Principal's focused leadership is truly appreciable.",
    name: "Mohsina Gadwale",
    relation: "Parent, Sr. KG",
  },
];
