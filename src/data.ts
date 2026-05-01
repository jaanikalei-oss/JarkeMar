export type Category = 'Leather' | 'Acrylic' | 'Drawing' | 'Ceramic' | 'Journal' | 'Poem';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: Category;
  year?: string;
  exhibition?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  chapter: string;
  category: 'Islamic Studies' | 'reflection' | 'research';
}

export interface Poem {
  id: string;
  title: string;
  content: string;
  date: string;
  chapter: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'l1',
    title: 'Balsa Wood & Leather Backpack',
    description: 'A structural piece where the skeleton of balsa wood is brought to the foreground, decorated with leather accents for a timeless, rigid form.',
    price: 480,
    image: 'https://images.unsplash.com/photo-1547984602-404003438110?q=80&w=2560&auto=format&fit=crop',
    category: 'Leather',
    year: '2023'
  },
  {
    id: 'l2',
    title: 'Wet-Molded Suede Satchel',
    description: 'A multifunctional bag created through traditional wet-molding techniques, emphasizing fluid form and structural integrity.',
    price: 320,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1600&auto=format&fit=crop',
    category: 'Leather',
    year: '2020'
  },
  {
    id: 'l3',
    title: 'Plywood Monochrome Clutch',
    description: 'A unique combination of plywood and monochrome leather, accented with delicate white lace for a high-contrast elegance.',
    price: 210,
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fd1001a5?q=80&w=1600&auto=format&fit=crop',
    category: 'Leather',
    year: '2022'
  },
  {
    id: 'a1',
    title: 'Delectus Study',
    description: 'Part of the 2018 Delectus exhibition. An exploration of choice and aesthetic harmony through acrylic layers.',
    price: 950,
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=2000&auto=format&fit=crop',
    category: 'Acrylic',
    year: '2018',
    exhibition: 'Delectus'
  },
  {
    id: 'd1',
    title: 'Doodlings / Kritseldused',
    description: 'A visualization of emotions and dreams, where graphic lines breathe life into the silence of thought.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2000&auto=format&fit=crop',
    category: 'Drawing',
    year: '2016',
    exhibition: 'Kritseldused'
  },
  {
    id: 'c1',
    title: 'Botanical Ceramic Study',
    description: 'Clay printable with plants, moldable with water. Exploring the similarities between leather and clay processes.',
    price: 85,
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=1600&auto=format&fit=crop',
    category: 'Ceramic',
    year: '2022'
  },
  {
    id: 'a2',
    title: 'Audentes Fortuna Iuvat Mural',
    description: 'First ever mural in Raasiku Community Center, painted in Raasiku. An exploration of fortune and intensive acrylics.',
    price: 0,
    image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=1600&auto=format&fit=crop',
    category: 'Acrylic',
    year: '2018',
    exhibition: 'Audentes Fortuna iuvat'
  }
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'j1',
    title: 'The Symmetry of Divine Creation',
    excerpt: 'Exploring how mathematical constants in nature point to a singular architect, and how we reflect this in geometric craft.',
    content: 'Full study here...',
    date: 'April 12, 2024',
    chapter: 'Chapter I: The Architect',
    category: 'Islamic Studies'
  },
  {
    id: 'j2',
    title: 'Ihsan: The Pursuit of Excellence',
    excerpt: 'In the Islamic tradition, beauty is not just aesthetic—it is a spiritual requirement of craftsmanship.',
    content: 'Full study here...',
    date: 'Feb 20, 2024',
    chapter: 'Chapter II: The Artisan',
    category: 'Islamic Studies'
  }
];

export const POEMS: Poem[] = [
  {
    id: 'p1',
    title: 'The Mosaic of Being',
    content: 'I want to be a mosaic,\nA hundred pieces bound by grace.\nNot a singular stone,\nBut a story in every space.',
    date: 'Sept 2023',
    chapter: 'Verses on Identity'
  },
  {
    id: 'p2',
    title: 'The Stitch',
    content: 'Between the hide and the thread,\nA prayer is silently said.\nEvery pull, a promise kept,\nWhile the world around us slept.',
    date: 'Jan 2024',
    chapter: 'Verses on Craft'
  }
];
