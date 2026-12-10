import type { Offer } from '@/types';

/** SAMPLE PROMOTIONS – mirrors the `offers` table. Toggle `active` to show or hide an offer. */
export const offers: Offer[] = [
  {
    id: 'family-deal',
    slug: 'oferta-familjare',
    title: { sq: 'Oferta Familjare', en: 'Family Deal' },
    description: {
      sq: 'Dy pica familjare sipas zgjedhjes, patate të skuqura dhe një Coca-Cola 1.5 L. Mjafton për 4–6 persona.',
      en: 'Two family-size pizzas of your choice, fries and a 1.5 L Coca-Cola. Feeds 4–6 people.',
    },
    includes: {
      sq: ['2 pica familjare (45 cm) nga Klasiket ose Vegjetariane', '1 patate të skuqura e madhe', '1 Coca-Cola 1.5 L'],
      en: ['2 family pizzas (45 cm) from the Classic or Vegetarian range', '1 large fries', '1 Coca-Cola 1.5 L'],
    },
    conditions: {
      sq: 'E vlefshme çdo ditë. Zgjedhjen e picave e konfirmoni në mesazhin e porosisë.',
      en: 'Valid every day. Confirm your pizza choices in the order message.',
    },
    highlight: { sq: 'Kurseni deri në 20%', en: 'Save up to 20%' },
    image: '/images/offers/family.jpg',
    imageAlt: {
      sq: 'Pica pepperoni në kuti me një fetë të ngritur, gati për familjen',
      en: 'Pepperoni pizza in a box with a slice lifted, ready for the family',
    },
    price: 3290,
    originalPrice: 4120,
    active: true,
    sortOrder: 1,
  },
  {
    id: 'pizza-drink',
    slug: 'pica-dhe-pije',
    title: { sq: 'Pica + Pije', en: 'Pizza + Drink' },
    description: {
      sq: 'Një pica mesatare klasike dhe një pije e ftohtë sipas zgjedhjes. Dreka e përsosur.',
      en: 'One medium classic pizza and a cold drink of your choice. The perfect lunch.',
    },
    includes: {
      sq: ['1 pica mesatare (30 cm) nga Klasiket', '1 pije kanoçe 330 ml ose limonadë'],
      en: ['1 medium pizza (30 cm) from the Classics', '1 canned drink 330 ml or lemonade'],
    },
    conditions: { sq: 'E vlefshme çdo ditë nga ora 11:00 deri në 16:00.', en: 'Valid daily from 11:00 to 16:00.' },
    highlight: { sq: 'Drekë', en: 'Lunch' },
    image: '/images/offers/pizza-drink.jpg',
    imageAlt: {
      sq: 'Pica e prerë mbi dërrasë druri me salca dhe një pije',
      en: 'Sliced pizza on a wooden board with dips and a drink',
    },
    price: 790,
    originalPrice: 930,
    active: true,
    sortOrder: 2,
  },
  {
    id: 'weekend-special',
    slug: 'speciale-fundjave',
    title: { sq: 'Speciale e Fundjavës', en: 'Weekend Special' },
    description: {
      sq: 'Porositni çdo pica të madhe dhe merrni një ëmbëlsirë falas sipas zgjedhjes.',
      en: 'Order any large pizza and get a dessert of your choice on the house.',
    },
    includes: {
      sq: ['1 pica e madhe (36 cm) nga e gjithë menyja', '1 ëmbëlsirë falas'],
      en: ['1 large pizza (36 cm) from the full menu', '1 free dessert'],
    },
    conditions: {
      sq: 'E vlefshme të shtunën dhe të dielën. Çmimi i shfaqur është për Margherita; picat e tjera kanë diferencë.',
      en: 'Valid Saturday and Sunday. The price shown is for a Margherita; other pizzas are charged the difference.',
    },
    highlight: { sq: 'Ëmbëlsirë falas', en: 'Free dessert' },
    image: '/images/offers/weekend.jpg',
    imageAlt: {
      sq: 'Pica pepperoni mbi dërrasë druri me djathë që tërhiqet',
      en: 'Pepperoni pizza on a wooden board with stretching cheese',
    },
    price: 850,
    originalPrice: 1230,
    active: true,
    sortOrder: 3,
  },
  {
    id: 'combo-duo',
    slug: 'kombo-per-dy',
    title: { sq: 'Kombo për Dy', en: 'Combo for Two' },
    description: {
      sq: 'Dy pica mesatare, krahë pule BBQ dhe dy pije. Ideale për një mbrëmje në shtëpi.',
      en: 'Two medium pizzas, BBQ wings and two drinks. Ideal for a night in.',
    },
    includes: {
      sq: ['2 pica mesatare (30 cm) sipas zgjedhjes', '6 krahë pule BBQ', '2 pije kanoçe 330 ml'],
      en: ['2 medium pizzas (30 cm) of your choice', '6 BBQ chicken wings', '2 canned drinks 330 ml'],
    },
    conditions: {
      sq: 'Picat Premium kanë një diferencë prej 250 lekë secila.',
      en: 'Premium pizzas carry a 250 ALL supplement each.',
    },
    highlight: { sq: 'Për dy', en: 'For two' },
    image: '/images/offers/lunch.jpg',
    imageAlt: {
      sq: 'Fetë pice pepperoni mbi letër me një gotë pije',
      en: 'Slice of pepperoni pizza on paper with a drink',
    },
    price: 1990,
    originalPrice: 2210,
    active: true,
    sortOrder: 4,
  },
  {
    id: 'party-box',
    slug: 'kutia-e-festes',
    title: { sq: 'Kutia e Festës', en: 'Party Box' },
    description: {
      sq: 'Katër pica të mëdha, dy patate të mëdha dhe dy Coca-Cola 1.5 L për festa dhe zyra.',
      en: 'Four large pizzas, two large fries and two 1.5 L Coca-Colas for parties and offices.',
    },
    includes: {
      sq: ['4 pica të mëdha (36 cm) sipas zgjedhjes', '2 patate të skuqura të mëdha', '2 Coca-Cola 1.5 L'],
      en: ['4 large pizzas (36 cm) of your choice', '2 large fries', '2 Coca-Cola 1.5 L'],
    },
    conditions: {
      sq: 'Rekomandohet porosia të paktën 2 orë përpara.',
      en: 'Please order at least 2 hours in advance.',
    },
    highlight: { sq: '8–10 persona', en: 'Serves 8–10' },
    image: '/images/offers/party.jpg',
    imageAlt: {
      sq: 'Pica e madhe e prerë në feta mbi tavolinë druri',
      en: 'Large pizza cut into slices on a wooden table',
    },
    price: 4290,
    originalPrice: 4940,
    active: true,
    sortOrder: 5,
  },
];
