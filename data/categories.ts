import type { Category } from '@/types';

/** SAMPLE DATA – mirrors the `categories` table in supabase/schema.sql. */
export const categories: Category[] = [
  {
    id: 'classic',
    slug: { sq: 'pica-klasike', en: 'classic-pizzas' },
    name: { sq: 'Pica Klasike', en: 'Classic Pizzas' },
    description: {
      sq: 'Recetat që e bënë picën të dashur në gjithë botën, të përgatitura siç duhet.',
      en: 'The recipes that made pizza loved around the world, made the right way.',
    },
    sortOrder: 1,
    isPizza: true,
  },
  {
    id: 'signature',
    slug: { sq: 'pica-speciale', en: 'signature-pizzas' },
    name: { sq: 'Pica Speciale', en: 'Signature Pizzas' },
    description: {
      sq: 'Kombinimet tona origjinale, të krijuara në kuzhinën e PICA IME.',
      en: 'Our own combinations, created in the PICA IME kitchen.',
    },
    sortOrder: 2,
    isPizza: true,
  },
  {
    id: 'meat',
    slug: { sq: 'pica-me-mish', en: 'meat-lovers' },
    name: { sq: 'Pica me Mish', en: 'Meat Lovers' },
    description: {
      sq: 'Proshutë, sallam pikant, salsiçe dhe pulë – për ata që duan shije të fortë.',
      en: 'Ham, spicy salami, sausage and chicken, for anyone who likes bold flavours.',
    },
    sortOrder: 3,
    isPizza: true,
  },
  {
    id: 'vegetarian',
    slug: { sq: 'pica-vegjetariane', en: 'vegetarian' },
    name: { sq: 'Pica Vegjetariane', en: 'Vegetarian' },
    description: {
      sq: 'Perime të stinës, djathëra të zgjedhur dhe erëza të freskëta.',
      en: 'Seasonal vegetables, carefully chosen cheeses and fresh herbs.',
    },
    sortOrder: 4,
    isPizza: true,
  },
  {
    id: 'premium',
    slug: { sq: 'pica-premium', en: 'premium-pizzas' },
    name: { sq: 'Pica Premium', en: 'Premium Pizzas' },
    description: {
      sq: 'Përbërës të rrallë: tartuf, bufala DOP, stracciatella dhe ’nduja kalabreze.',
      en: 'Special ingredients: truffle, buffalo mozzarella DOP, stracciatella and Calabrian ’nduja.',
    },
    sortOrder: 5,
    isPizza: true,
  },
  {
    id: 'extras',
    slug: { sq: 'shtesa', en: 'extras' },
    name: { sq: 'Shtesa', en: 'Extras' },
    description: {
      sq: 'Shoqëruese të përsosura për picën tuaj.',
      en: 'The perfect companions for your pizza.',
    },
    sortOrder: 6,
    isPizza: false,
  },
  {
    id: 'drinks',
    slug: { sq: 'pije', en: 'drinks' },
    name: { sq: 'Pije', en: 'Drinks' },
    description: {
      sq: 'Pije freskuese, lëngje natyrale dhe birrë e ftohtë.',
      en: 'Soft drinks, fresh juices and cold beer.',
    },
    sortOrder: 7,
    isPizza: false,
  },
  {
    id: 'desserts',
    slug: { sq: 'embelsira', en: 'desserts' },
    name: { sq: 'Ëmbëlsira', en: 'Desserts' },
    description: {
      sq: 'Një fund i ëmbël, i përgatitur çdo ditë në kuzhinën tonë.',
      en: 'A sweet finish, made fresh every day in our kitchen.',
    },
    sortOrder: 8,
    isPizza: false,
  },
];
