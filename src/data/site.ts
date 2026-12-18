export const name = 'Charles Gasse';
export const navigation = ['Home', 'About', 'Books', 'Contact'];
export const publicRoutes = ['/'];
export const contactEmail = 'charlesg65@gmail.com';

// Most recent first. The first entry gets the featured treatment.
interface Book {
  title: string;
  description: string;
  series?: string;
  editions?: string;
  image: string;
  isbn: string;
  width: number;
  height: number;
}
export const books: Book[] = [
  {
    title: 'Honey the Hyena Becomes a Vegetarian and Traps a Thief',
    series: 'The Adventures of Honey the Hyena · Book 2',
    description: 'Honey decides to become a vegetarian farmer. When a thief strikes, she joins forces with an unlikely group of friends. Can she catch the culprit and stick to her new diet?',
    image: '/honey-2.webp',
    isbn: '9783982257471',
    width: 985,
    height: 1500,
  },
  {
    title: 'Honey Wants to Eat a Human',
    series: 'The Adventures of Honey the Hyena · Book 1',
    description: 'Honey is tired of eating leftovers. She wants a human for dinner, but first she has to catch one.',
    image: '/honey-1.webp',
    isbn: '9783982257440',
    width: 984,
    height: 1500,
  },
  {
    title: 'Tsuro and Shumba',
    description: 'In this Zimbabwean folktale, Shumba the lion is too old to hunt big game. Tsuro the hare offers to help him catch the meal of a lifetime.',
    editions: 'English and German editions',
    image: '/tsuro-and-shumba.webp',
    isbn: '9783982257402',
    width: 1000,
    height: 1000,
  },
];
