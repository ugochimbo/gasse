export const name = 'Charles Gasse';
export const navigation = ['Home', 'About', 'Books', 'Contact'];
export const publicRoutes = ['/'];
export const contactEmail: string = '';

// Most recent first. The first entry gets the featured treatment.
interface Book {
  title: string;
  description: string;
  editions: string;
  image: string;
  alt: string;
}
export const books: Book[] = [
  {
    title: 'Tsuro and Shumba',
    description: 'In his first children’s book, Charles draws on the humour of the animal tales he heard growing up and his own memories of African wildlife.',
    editions: 'English and German editions',
    image: '/story.svg',
    alt: 'An illustration of a hare looking up at a lion',
  },
];
