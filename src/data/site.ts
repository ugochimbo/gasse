export const name = 'Charles Gasse';
export const navigation = ['Home', 'About', 'Books', 'Contact'];
export const publicRoutes = ['/'];
export const contactEmail = 'charlesg65@gmail.com';

// Most recent first. The first entry gets the featured treatment.
interface Book {
  title: string;
  description?: string;
  series?: string;
  editions?: string;
  image: string;
  alt: string;
}
export const books: Book[] = [
  {
    title: 'Honey the Hyena Becomes a Vegetarian and Traps a Thief',
    series: 'The Adventures of Honey the Hyena · Book 2',
    description: 'Honey has given up meat. But how does a hyena with a taste for vegetables catch a thief?',
    image: '/honey.svg',
    alt: 'A smiling spotted hyena surrounded by leaves',
  },
  {
    title: 'Honey Wants to Eat a Human',
    series: 'The Adventures of Honey the Hyena · Book 1',
    image: '/honey.svg',
    alt: 'Honey the Hyena',
  },
  {
    title: 'Tsuro and Shumba',
    description: 'In his first children’s book, Charles draws on the humour of the animal tales he heard growing up and his own memories of African wildlife.',
    editions: 'English and German editions',
    image: '/story.svg',
    alt: 'An illustration of a hare looking up at a lion',
  },
];
