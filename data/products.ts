import type { Product } from '@/types';
import { pizzaSizes, singleSize } from './sizes';

/**
 * SAMPLE MENU DATA (demonstration) – prices in ALL.
 * In production this is served from the `products` / `product_sizes` tables (see lib/data/catalog.ts).
 */
type Draft = Omit<Product, 'available' | 'sortOrder' | 'featured' | 'vegetarian'> &
  Partial<Pick<Product, 'available' | 'featured' | 'vegetarian'>>;

const drafts: Draft[] = [
  /* ───────────── Classic ───────────── */
  {
    id: 'margherita',
    slug: 'margherita',
    categoryId: 'classic',
    name: { sq: 'Margherita', en: 'Margherita' },
    shortDescription: {
      sq: 'Salcë domateje San Marzano, mocarelë fior di latte dhe borzilok i freskët.',
      en: 'San Marzano tomato, fior di latte mozzarella and fresh basil.',
    },
    description: {
      sq: 'Pica që i nis të gjitha. Brumë i pjekur ngadalë për 48 orë, salcë domateje San Marzano, mocarelë fior di latte, gjethe borziloku të këputura në çast dhe një fije vaj ulliri ekstra të virgjër. E thjeshtë, e ekuilibruar dhe e pagabueshme.',
      en: 'The pizza that started it all. Dough fermented slowly for 48 hours, San Marzano tomato sauce, fior di latte mozzarella, basil leaves picked fresh and a thread of extra-virgin olive oil. Simple, balanced and impossible to get wrong.',
    },
    ingredients: {
      sq: ['Salcë domateje San Marzano', 'Mocarelë fior di latte', 'Borzilok i freskët', 'Vaj ulliri ekstra i virgjër'],
      en: ['San Marzano tomato sauce', 'Fior di latte mozzarella', 'Fresh basil', 'Extra-virgin olive oil'],
    },
    image: '/images/pizzas/margherita.jpg',
    imageAlt: {
      sq: 'Pica Margherita me mocarelë të shkrirë dhe gjethe borziloku mbi një pjatë të bardhë',
      en: 'Margherita pizza with melted mozzarella and basil leaves on a white plate',
    },
    sizes: pizzaSizes([450, 650, 850, 1500]),
    featured: true,
    vegetarian: true,
    badge: 'bestseller',
  },
  {
    id: 'diavola',
    slug: 'diavola',
    categoryId: 'classic',
    name: { sq: 'Diavola', en: 'Diavola' },
    shortDescription: {
      sq: 'Sallam pikant, mocarelë dhe një prekje djegëse speci kalabrez.',
      en: 'Spicy salami, mozzarella and a hint of Calabrian chilli.',
    },
    description: {
      sq: 'Për ata që e duan picën me karakter. Sallam pikant i prerë hollë që skuqet lehtë në furrë, mocarelë fior di latte, salcë domateje dhe vaj djegës kalabrez i bërë nga ne.',
      en: 'For people who like a pizza with some heat. Thinly sliced spicy salami that crisps at the edges in the oven, fior di latte mozzarella, tomato sauce and our own Calabrian chilli oil.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë fior di latte', 'Sallam pikant', 'Vaj djegës kalabrez', 'Rigon'],
      en: ['Tomato sauce', 'Fior di latte mozzarella', 'Spicy salami', 'Calabrian chilli oil', 'Oregano'],
    },
    image: '/images/pizzas/diavola.jpg',
    imageAlt: {
      sq: 'Pica Diavola me feta sallami pikant mbi mocarelë të shkrirë',
      en: 'Diavola pizza topped with slices of spicy salami over melted mozzarella',
    },
    sizes: pizzaSizes([550, 750, 990, 1750]),
    featured: true,
    spicy: true,
    badge: 'spicy',
  },
  {
    id: 'quattro-formaggi',
    slug: 'quattro-formaggi',
    categoryId: 'classic',
    name: { sq: 'Quattro Formaggi', en: 'Quattro Formaggi' },
    shortDescription: {
      sq: 'Katër djathëra: mocarelë, gorgonzola, parmixhano dhe fontina.',
      en: 'Four cheeses: mozzarella, gorgonzola, parmigiano and fontina.',
    },
    description: {
      sq: 'Një pica e bardhë, kremoze dhe intensive. Mocarela jep butësinë, gorgonzola karakterin, fontina kremozitetin dhe parmixhano reggiano mbyll me një shije të thellë e të kripur.',
      en: 'A rich, creamy white pizza. Mozzarella for softness, gorgonzola for character, fontina for creaminess and Parmigiano Reggiano for a deep, savoury finish.',
    },
    ingredients: {
      sq: ['Mocarelë fior di latte', 'Gorgonzola', 'Parmixhano Reggiano', 'Fontina', 'Piper i zi'],
      en: ['Fior di latte mozzarella', 'Gorgonzola', 'Parmigiano Reggiano', 'Fontina', 'Black pepper'],
    },
    image: '/images/pizzas/quattro-formaggi.jpg',
    imageAlt: {
      sq: 'Pica Quattro Formaggi me katër lloje djathi të shkrirë dhe kore të artë',
      en: 'Quattro Formaggi pizza with four melted cheeses and a golden crust',
    },
    sizes: pizzaSizes([590, 790, 1050, 1850]),
    featured: true,
    vegetarian: true,
  },
  {
    id: 'siciliana',
    slug: 'siciliana',
    categoryId: 'classic',
    name: { sq: 'Siciliana', en: 'Siciliana' },
    shortDescription: {
      sq: 'Sallam, ullinj të zinj, rigon dhe mocarelë.',
      en: 'Salami, black olives, oregano and mozzarella.',
    },
    description: {
      sq: 'Shije mesdhetare në formën më të pastër: sallam italian, ullinj të zinj të pjekur, rigon i tharë në diell dhe mocarelë mbi salcën tonë të domates.',
      en: 'Mediterranean flavour at its simplest: Italian salami, baked black olives, sun-dried oregano and mozzarella over our tomato sauce.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Sallam italian', 'Ullinj të zinj', 'Rigon'],
      en: ['Tomato sauce', 'Mozzarella', 'Italian salami', 'Black olives', 'Oregano'],
    },
    image: '/images/pizzas/siciliana.jpg',
    imageAlt: {
      sq: 'Pica Siciliana me sallam dhe ullinj të zinj',
      en: 'Siciliana pizza with salami and black olives',
    },
    sizes: pizzaSizes([520, 720, 950, 1700]),
  },

  /* ───────────── Signature ───────────── */
  {
    id: 'pica-ime-speciale',
    slug: 'pica-ime-speciale',
    categoryId: 'signature',
    name: { sq: 'Pica Ime Speciale', en: 'Pica Ime Special' },
    shortDescription: {
      sq: 'Pica jonë firmë: sallam pikant, domate qershi, ullinj dhe borzilok.',
      en: 'Our signature pizza: spicy salami, cherry tomatoes, olives and basil.',
    },
    description: {
      sq: 'Receta që mban emrin tonë. Sallam pikant, domate qershi të pjekura, ullinj Kalamata, mocarelë fior di latte dhe borzilok i freskët, mbi një brumë të lehtë e të ajrosur. Pica që klientët tanë e porosisin më shpesh.',
      en: 'The recipe that carries our name. Spicy salami, roasted cherry tomatoes, Kalamata olives, fior di latte mozzarella and fresh basil on a light, airy crust. It is the pizza our guests order more than any other.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë fior di latte', 'Sallam pikant', 'Domate qershi', 'Ullinj Kalamata', 'Borzilok'],
      en: ['Tomato sauce', 'Fior di latte mozzarella', 'Spicy salami', 'Cherry tomatoes', 'Kalamata olives', 'Basil'],
    },
    image: '/images/pizzas/pica-ime-speciale.jpg',
    imageAlt: {
      sq: 'Pica Ime Speciale me sallam, domate qershi, ullinj dhe gjethe borziloku',
      en: 'Pica Ime Special pizza with salami, cherry tomatoes, olives and basil leaves',
    },
    sizes: pizzaSizes([650, 890, 1150, 1990]),
    featured: true,
    badge: 'chef',
  },
  {
    id: 'capricciosa',
    slug: 'capricciosa',
    categoryId: 'signature',
    name: { sq: 'Capricciosa e Shtëpisë', en: 'House Capricciosa' },
    shortDescription: {
      sq: 'Kërpudha, domate qershi, hudhër e pjekur dhe barishte.',
      en: 'Mushrooms, cherry tomatoes, roasted garlic and herbs.',
    },
    description: {
      sq: 'Versioni ynë i Capricciosa-s klasike: kërpudha të skuqura në gjalpë, domate qershi, hudhër e pjekur ngadalë, mocarelë dhe një përzierje barishtesh të freskëta.',
      en: 'Our take on the classic Capricciosa: butter-sautéed mushrooms, cherry tomatoes, slow-roasted garlic, mozzarella and a mix of fresh herbs.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Kërpudha', 'Domate qershi', 'Hudhër e pjekur', 'Barishte të freskëta'],
      en: ['Tomato sauce', 'Mozzarella', 'Mushrooms', 'Cherry tomatoes', 'Roasted garlic', 'Fresh herbs'],
    },
    image: '/images/pizzas/capricciosa.jpg',
    imageAlt: {
      sq: 'Feta pice Capricciosa me kërpudha, domate qershi dhe hudhër',
      en: 'Slices of Capricciosa pizza with mushrooms, cherry tomatoes and garlic',
    },
    sizes: pizzaSizes([600, 820, 1090, 1900]),
    vegetarian: true,
  },
  {
    id: 'bufala-pomodorini',
    slug: 'bufala-e-pomodorini',
    categoryId: 'signature',
    name: { sq: 'Bufala e Pomodorini', en: 'Bufala e Pomodorini' },
    shortDescription: {
      sq: 'Mocarelë bufale, domate qershi të freskëta dhe borzilok.',
      en: 'Buffalo mozzarella, fresh cherry tomatoes and basil.',
    },
    description: {
      sq: 'Domate qershi të prera në gjysmë, mocarelë bufale e shtuar sapo pica del nga furra dhe borzilok. E freskët, e lehtë dhe me shije vere.',
      en: 'Halved cherry tomatoes, buffalo mozzarella added the moment the pizza leaves the oven, and basil. Fresh, light and full of summer.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë bufale', 'Domate qershi', 'Borzilok', 'Vaj ulliri'],
      en: ['Tomato sauce', 'Buffalo mozzarella', 'Cherry tomatoes', 'Basil', 'Olive oil'],
    },
    image: '/images/pizzas/bufala-pomodorini.jpg',
    imageAlt: {
      sq: 'Një dorë merr një fetë pice me mocarelë bufale dhe domate qershi',
      en: 'A hand lifting a slice of pizza with buffalo mozzarella and cherry tomatoes',
    },
    sizes: pizzaSizes([650, 890, 1150, 1990]),
    vegetarian: true,
    badge: 'new',
  },
  {
    id: 'rucola-crudo',
    slug: 'rucola-e-crudo',
    categoryId: 'signature',
    name: { sq: 'Rukola e Crudo', en: 'Rocket & Prosciutto Crudo' },
    shortDescription: {
      sq: 'Proshutë crudo, rukola e freskët dhe ashkla parmixhano.',
      en: 'Prosciutto crudo, fresh rocket and shaved parmigiano.',
    },
    description: {
      sq: 'Baza me domate dhe mocarelë piqet në furrë, pastaj shtojmë proshutë crudo të prerë hollë, rukola të freskët, ashkla parmixhano dhe pak glazurë balsamike.',
      en: 'A tomato and mozzarella base is baked first, then finished with thinly sliced prosciutto crudo, fresh rocket, shaved parmigiano and a drizzle of balsamic glaze.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Proshutë crudo', 'Rukola', 'Parmixhano', 'Glazurë balsamike'],
      en: ['Tomato sauce', 'Mozzarella', 'Prosciutto crudo', 'Rocket', 'Parmigiano', 'Balsamic glaze'],
    },
    image: '/images/pizzas/rucola-crudo.jpg',
    imageAlt: {
      sq: 'Pica me rukola të freskët e prerë në feta mbi letër furre',
      en: 'Pizza topped with fresh rocket, cut into slices on baking paper',
    },
    sizes: pizzaSizes([690, 920, 1190, 2090]),
  },

  /* ───────────── Meat ───────────── */
  {
    id: 'pepperoni-supreme',
    slug: 'pepperoni-supreme',
    categoryId: 'meat',
    name: { sq: 'Pepperoni Supreme', en: 'Pepperoni Supreme' },
    shortDescription: {
      sq: 'Dyfish pepperoni dhe mocarelë e bollshme mbi salcë domateje.',
      en: 'Double pepperoni and generous mozzarella on tomato sauce.',
    },
    description: {
      sq: 'Dy shtresa pepperoni që skuqen lehtë në skaje, mocarelë e bollshme dhe salcë domateje me rigon. E preferuara e madhe e çdo moshe.',
      en: 'Two layers of pepperoni that curl and crisp at the edges, plenty of mozzarella and oregano tomato sauce. A favourite at every age.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Pepperoni (shtresë e dyfishtë)', 'Rigon'],
      en: ['Tomato sauce', 'Mozzarella', 'Pepperoni (double layer)', 'Oregano'],
    },
    image: '/images/pizzas/pepperoni-supreme.jpg',
    imageAlt: {
      sq: 'Pica Pepperoni Supreme e mbuluar me feta pepperoni',
      en: 'Pepperoni Supreme pizza covered with pepperoni slices',
    },
    sizes: pizzaSizes([590, 790, 1050, 1850]),
    featured: true,
    badge: 'bestseller',
  },
  {
    id: 'prosciutto-funghi',
    slug: 'prosciutto-e-funghi',
    categoryId: 'meat',
    name: { sq: 'Proshutë e Kërpudha', en: 'Prosciutto e Funghi' },
    shortDescription: {
      sq: 'Proshutë e pjekur, kërpudha champignon dhe mocarelë.',
      en: 'Cooked ham, champignon mushrooms and mozzarella.',
    },
    description: {
      sq: 'Një klasike e dashur në Shqipëri dhe në Itali: proshutë e pjekur me cilësi të lartë, kërpudha champignon të freskëta, mocarelë dhe një gjethe borziloku.',
      en: 'A classic loved in Albania and Italy alike: quality cooked ham, fresh champignon mushrooms, mozzarella and a leaf of basil.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Proshutë e pjekur', 'Kërpudha champignon', 'Borzilok'],
      en: ['Tomato sauce', 'Mozzarella', 'Cooked ham', 'Champignon mushrooms', 'Basil'],
    },
    image: '/images/pizzas/prosciutto-funghi.jpg',
    imageAlt: {
      sq: 'Afër një pice me kërpudha të freskëta dhe gjethe borziloku',
      en: 'Close-up of a pizza with fresh mushrooms and basil leaves',
    },
    sizes: pizzaSizes([550, 750, 990, 1750]),
    featured: true,
  },
  {
    id: 'bbq-chicken',
    slug: 'bbq-chicken',
    categoryId: 'meat',
    name: { sq: 'Pulë BBQ', en: 'BBQ Chicken' },
    shortDescription: {
      sq: 'Pulë e marinuar, salcë BBQ, qepë e kuqe dhe ananas.',
      en: 'Marinated chicken, BBQ sauce, red onion and pineapple.',
    },
    description: {
      sq: 'Fileto pule e marinuar dhe e pjekur në skarë, salcë BBQ e tymosur në vend të domates, qepë e kuqe, ananas dhe koriandër e freskët. E ëmbël, e tymosur dhe shumë e shijshme.',
      en: 'Marinated, grilled chicken breast, smoky BBQ sauce instead of tomato, red onion, pineapple and fresh coriander. Sweet, smoky and very moreish.',
    },
    ingredients: {
      sq: ['Salcë BBQ', 'Mocarelë', 'Fileto pule', 'Qepë e kuqe', 'Ananas', 'Koriandër'],
      en: ['BBQ sauce', 'Mozzarella', 'Chicken breast', 'Red onion', 'Pineapple', 'Coriander'],
    },
    image: '/images/pizzas/bbq-chicken.jpg',
    imageAlt: {
      sq: 'Pica me pulë BBQ, ananas dhe qepë të kuqe mbi një dërrasë druri',
      en: 'BBQ chicken pizza with pineapple and red onion on a wooden board',
    },
    sizes: pizzaSizes([620, 850, 1120, 1950]),
  },
  {
    id: 'mix-mishi',
    slug: 'mix-mishi',
    categoryId: 'meat',
    name: { sq: 'Mix Mishi', en: 'Meat Feast' },
    shortDescription: {
      sq: 'Mish viçi i grirë, salsiçe, proshutë dhe speca të pjekur.',
      en: 'Minced beef, sausage, ham and roasted peppers.',
    },
    description: {
      sq: 'Pica më e pasur e menysë: mish viçi i grirë me erëza, salsiçe italiane, proshutë, speca të kuq të pjekur dhe mocarelë. Për oreks të madh.',
      en: 'The richest pizza on the menu: spiced minced beef, Italian sausage, ham, roasted red peppers and mozzarella. For a big appetite.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Mish viçi i grirë', 'Salsiçe italiane', 'Proshutë', 'Speca të pjekur'],
      en: ['Tomato sauce', 'Mozzarella', 'Minced beef', 'Italian sausage', 'Ham', 'Roasted peppers'],
    },
    image: '/images/pizzas/mix-mishi.jpg',
    imageAlt: {
      sq: 'Pica Mix Mishi me mish të grirë dhe speca mbi një dërrasë druri',
      en: 'Meat Feast pizza with minced beef and peppers on a wooden board',
    },
    sizes: pizzaSizes([690, 920, 1190, 2090]),
  },
  {
    id: 'salsiccia',
    slug: 'salsiccia-e-cipolla',
    categoryId: 'meat',
    name: { sq: 'Salsiçe e Qepë', en: 'Sausage & Onion' },
    shortDescription: {
      sq: 'Salsiçe e freskët, qepë e karamelizuar dhe kërpudha.',
      en: 'Fresh sausage, caramelised onion and mushrooms.',
    },
    description: {
      sq: 'Salsiçe e freskët e copëtuar me dorë, qepë e karamelizuar ngadalë, kërpudha dhe mocarelë, e pjekur në tavë gize për një kore krokante.',
      en: 'Hand-crumbled fresh sausage, slowly caramelised onion, mushrooms and mozzarella, baked in a cast-iron pan for a crisp crust.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Salsiçe e freskët', 'Qepë e karamelizuar', 'Kërpudha'],
      en: ['Tomato sauce', 'Mozzarella', 'Fresh sausage', 'Caramelised onion', 'Mushrooms'],
    },
    image: '/images/pizzas/salsiccia.jpg',
    imageAlt: {
      sq: 'Pica me salsiçe në tavë gize ndërsa nxirret një fetë',
      en: 'Sausage pizza in a cast-iron pan with a slice being lifted',
    },
    sizes: pizzaSizes([600, 820, 1090, 1900]),
  },
  {
    id: 'calabrese',
    slug: 'calabrese',
    categoryId: 'meat',
    name: { sq: 'Calabrese', en: 'Calabrese' },
    shortDescription: {
      sq: 'Salame piccante, speca djegës, borzilok dhe mjaltë djegëse.',
      en: 'Salame piccante, chilli peppers, basil and hot honey.',
    },
    description: {
      sq: 'Salame piccante kalabreze, speca djegës të freskët dhe mocarelë, e përfunduar me një fije mjaltë djegëse. Ëmbëlsia dhe djegësia në ekuilibër.',
      en: 'Calabrian salame piccante, fresh chilli peppers and mozzarella, finished with a drizzle of hot honey. Sweetness and heat in balance.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Salame piccante', 'Speca djegës', 'Mjaltë djegëse', 'Borzilok'],
      en: ['Tomato sauce', 'Mozzarella', 'Salame piccante', 'Chilli peppers', 'Hot honey', 'Basil'],
    },
    image: '/images/pizzas/calabrese.jpg',
    imageAlt: {
      sq: 'Pica Calabrese me salame piccante dhe borzilok, me një fetë të prerë',
      en: 'Calabrese pizza with salame piccante and basil, with one slice cut',
    },
    sizes: pizzaSizes([620, 850, 1120, 1950]),
    spicy: true,
  },

  /* ───────────── Vegetarian ───────────── */
  {
    id: 'bosco-verde',
    slug: 'bosco-verde',
    categoryId: 'vegetarian',
    name: { sq: 'Bosco Verde', en: 'Bosco Verde' },
    shortDescription: {
      sq: 'Spinaq i freskët, rikota, hudhër dhe limon.',
      en: 'Fresh spinach, ricotta, garlic and lemon.',
    },
    description: {
      sq: 'Një pica e bardhë e gjelbër: spinaq i freskët i kaluar me hudhër, rikota kremoze, mocarelë, lëkurë limoni dhe vaj ulliri. E lehtë, por plot shije.',
      en: 'A green white pizza: fresh spinach wilted with garlic, creamy ricotta, mozzarella, lemon zest and olive oil. Light but full of flavour.',
    },
    ingredients: {
      sq: ['Mocarelë', 'Spinaq i freskët', 'Rikota', 'Hudhër', 'Lëkurë limoni', 'Vaj ulliri'],
      en: ['Mozzarella', 'Fresh spinach', 'Ricotta', 'Garlic', 'Lemon zest', 'Olive oil'],
    },
    image: '/images/pizzas/bosco-verde.jpg',
    imageAlt: {
      sq: 'Pica Bosco Verde me spinaq të freskët dhe copa rikote',
      en: 'Bosco Verde pizza with fresh spinach and dollops of ricotta',
    },
    sizes: pizzaSizes([590, 790, 1050, 1850]),
    vegetarian: true,
    featured: true,
  },
  {
    id: 'vegetariana',
    slug: 'vegetariana',
    categoryId: 'vegetarian',
    name: { sq: 'Vegjetariane', en: 'Vegetariana' },
    shortDescription: {
      sq: 'Speca, misër, ullinj, kërpudha dhe qepë.',
      en: 'Peppers, sweetcorn, olives, mushrooms and onion.',
    },
    description: {
      sq: 'Perime me ngjyra dhe me shije: speca të kuq e të verdhë, misër i ëmbël, ullinj të zinj, kërpudha, qepë dhe mocarelë mbi salcë domateje.',
      en: 'Colourful, generous vegetables: red and yellow peppers, sweetcorn, black olives, mushrooms, onion and mozzarella on tomato sauce.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Speca', 'Misër', 'Ullinj të zinj', 'Kërpudha', 'Qepë'],
      en: ['Tomato sauce', 'Mozzarella', 'Peppers', 'Sweetcorn', 'Black olives', 'Mushrooms', 'Onion'],
    },
    image: '/images/pizzas/vegetariana.jpg',
    imageAlt: {
      sq: 'Pica vegjetariane me speca, misër dhe ullinj mbi një lopatë druri',
      en: 'Vegetarian pizza with peppers, sweetcorn and olives on a wooden peel',
    },
    sizes: pizzaSizes([520, 720, 950, 1700]),
    vegetarian: true,
  },
  {
    id: 'primavera',
    slug: 'primavera',
    categoryId: 'vegetarian',
    name: { sq: 'Primavera', en: 'Primavera' },
    shortDescription: {
      sq: 'Perime të stinës, domate të freskëta dhe barishte.',
      en: 'Seasonal vegetables, fresh tomatoes and herbs.',
    },
    description: {
      sq: 'Një festë e perimeve të stinës: domate të freskëta, speca, qepë e kuqe, kungulleshë dhe barishte, mbi mocarelë dhe salcë domateje.',
      en: 'A celebration of seasonal vegetables: fresh tomatoes, peppers, red onion, courgette and herbs over mozzarella and tomato sauce.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Domate të freskëta', 'Speca', 'Qepë e kuqe', 'Kungulleshë', 'Barishte'],
      en: ['Tomato sauce', 'Mozzarella', 'Fresh tomatoes', 'Peppers', 'Red onion', 'Courgette', 'Herbs'],
    },
    image: '/images/pizzas/primavera.jpg',
    imageAlt: {
      sq: 'Pica Primavera e mbuluar me perime të freskëta me ngjyra',
      en: 'Primavera pizza topped with colourful fresh vegetables',
    },
    sizes: pizzaSizes([540, 740, 970, 1720]),
    vegetarian: true,
  },
  {
    id: 'mediterranea',
    slug: 'mediterranea',
    categoryId: 'vegetarian',
    name: { sq: 'Mesdhetare', en: 'Mediterranea' },
    shortDescription: {
      sq: 'Domate, ullinj jeshilë, djathë i bardhë dhe rigon.',
      en: 'Tomatoes, green olives, white cheese and oregano.',
    },
    description: {
      sq: 'Shije të njohura të bregdetit: domate të freskëta, ullinj jeshilë, djathë i bardhë vendi, mocarelë dhe rigon. Një përshëndetje nga Mesdheu.',
      en: 'Familiar coastal flavours: fresh tomatoes, green olives, local white cheese, mozzarella and oregano. A taste of the Mediterranean.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Domate të freskëta', 'Ullinj jeshilë', 'Djathë i bardhë', 'Rigon'],
      en: ['Tomato sauce', 'Mozzarella', 'Fresh tomatoes', 'Green olives', 'Local white cheese', 'Oregano'],
    },
    image: '/images/pizzas/mediterranea.jpg',
    imageAlt: {
      sq: 'Pica mesdhetare me domate dhe ullinj jeshilë në feta',
      en: 'Mediterranean pizza with tomatoes and green olives, sliced',
    },
    sizes: pizzaSizes([540, 740, 970, 1720]),
    vegetarian: true,
  },
  {
    id: 'caprese',
    slug: 'caprese',
    categoryId: 'vegetarian',
    name: { sq: 'Caprese', en: 'Caprese' },
    shortDescription: {
      sq: 'Domate, mocarelë dhe borzilok si sallata e famshme.',
      en: 'Tomato, mozzarella and basil, like the famous salad.',
    },
    description: {
      sq: 'E frymëzuar nga sallata e Caprit: domate të freskëta, mocarelë, borzilok dhe vaj ulliri, mbi një bazë të hollë dhe krokante.',
      en: 'Inspired by the Capri salad: fresh tomatoes, mozzarella, basil and olive oil on a thin, crisp base.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', 'Domate të freskëta', 'Borzilok', 'Vaj ulliri'],
      en: ['Tomato sauce', 'Mozzarella', 'Fresh tomatoes', 'Basil', 'Olive oil'],
    },
    image: '/images/pizzas/caprese.jpg',
    imageAlt: {
      sq: 'Pica Caprese me domate, mocarelë dhe borzilok mbi sfond të errët',
      en: 'Caprese pizza with tomato, mozzarella and basil on a dark background',
    },
    sizes: pizzaSizes([500, 700, 920, 1650]),
    vegetarian: true,
  },

  /* ───────────── Premium ───────────── */
  {
    id: 'tartufo-porcini',
    slug: 'tartufo-e-porcini',
    categoryId: 'premium',
    name: { sq: 'Tartuf e Porçini', en: 'Truffle & Porcini' },
    shortDescription: {
      sq: 'Krem tartufi, kërpudha porçini, spinaq dhe mocarelë.',
      en: 'Truffle cream, porcini mushrooms, spinach and mozzarella.',
    },
    description: {
      sq: 'Pica jonë më elegante. Krem tartufi i zi si bazë, kërpudha porçini, spinaq i ri, mocarelë fior di latte dhe ashkla parmixhano. Shijohet më mirë me një gotë verë të kuqe.',
      en: 'Our most refined pizza. Black truffle cream base, porcini mushrooms, baby spinach, fior di latte mozzarella and shaved parmigiano. Best enjoyed with a glass of red wine.',
    },
    ingredients: {
      sq: ['Krem tartufi i zi', 'Mocarelë fior di latte', 'Kërpudha porçini', 'Spinaq i ri', 'Parmixhano'],
      en: ['Black truffle cream', 'Fior di latte mozzarella', 'Porcini mushrooms', 'Baby spinach', 'Parmigiano'],
    },
    image: '/images/pizzas/tartufo-porcini.jpg',
    imageAlt: {
      sq: 'Pica me tartuf dhe kërpudha porçini e shërbyer me verë të bardhë',
      en: 'Truffle and porcini pizza served with a glass of white wine',
    },
    sizes: pizzaSizes([850, 1150, 1490, 2590]),
    featured: true,
    badge: 'chef',
  },
  {
    id: 'bufala-dop',
    slug: 'bufala-dop',
    categoryId: 'premium',
    name: { sq: 'Margherita Bufala DOP', en: 'Margherita Bufala DOP' },
    shortDescription: {
      sq: 'Mocarelë bufale DOP nga Kampania, San Marzano dhe borzilok.',
      en: 'Buffalo mozzarella DOP from Campania, San Marzano and basil.',
    },
    description: {
      sq: 'Margherita në nivelin më të lartë: mocarelë bufale DOP nga Kampania, domate San Marzano DOP, borzilok dhe vaj ulliri ekstra i virgjër. Kore e fryrë, me njolla të pjekura në furrë druri.',
      en: 'The Margherita at its finest: buffalo mozzarella DOP from Campania, San Marzano DOP tomatoes, basil and extra-virgin olive oil, with a puffy, leopard-spotted crust from the wood-fired oven.',
    },
    ingredients: {
      sq: ['Domate San Marzano DOP', 'Mocarelë bufale DOP', 'Borzilok', 'Vaj ulliri ekstra i virgjër'],
      en: ['San Marzano DOP tomatoes', 'Buffalo mozzarella DOP', 'Basil', 'Extra-virgin olive oil'],
    },
    image: '/images/pizzas/bufala-dop.jpg',
    imageAlt: {
      sq: 'Margherita me mocarelë bufale dhe kore të pjekur në furrë druri',
      en: 'Margherita with buffalo mozzarella and a wood-fired crust',
    },
    sizes: pizzaSizes([790, 1050, 1390, 2390]),
    vegetarian: true,
  },
  {
    id: 'nduja-stracciatella',
    slug: 'nduja-e-stracciatella',
    categoryId: 'premium',
    name: { sq: '’Nduja e Stracciatella', en: '’Nduja & Stracciatella' },
    shortDescription: {
      sq: '’Nduja kalabreze, stracciatella kremoze dhe rukola.',
      en: 'Calabrian ’nduja, creamy stracciatella and rocket.',
    },
    description: {
      sq: '’Nduja pikante që shkrihet në salcë, salame, stracciatella e freskët e shtuar pas pjekjes, rukola dhe borzilok. Kontrast i bukur mes djegësisë dhe kremozitetit.',
      en: 'Spicy ’nduja that melts into the sauce, salame, fresh stracciatella added after baking, rocket and basil. A great contrast of heat and creaminess.',
    },
    ingredients: {
      sq: ['Salcë domateje', 'Mocarelë', '’Nduja kalabreze', 'Salame', 'Stracciatella', 'Rukola', 'Borzilok'],
      en: ['Tomato sauce', 'Mozzarella', 'Calabrian ’nduja', 'Salame', 'Stracciatella', 'Rocket', 'Basil'],
    },
    image: '/images/pizzas/nduja-stracciatella.jpg',
    imageAlt: {
      sq: 'Pica me ’nduja, salame dhe gjethe borziloku mbi një pjatë',
      en: 'Pizza with ’nduja, salame and basil leaves on a plate',
    },
    sizes: pizzaSizes([820, 1100, 1450, 2490]),
    spicy: true,
    badge: 'new',
  },

  /* ───────────── Extras ───────────── */
  {
    id: 'patate',
    slug: 'patate-te-skuqura',
    categoryId: 'extras',
    name: { sq: 'Patate të skuqura', en: 'Fries' },
    shortDescription: {
      sq: 'Patate krokante me parmixhano dhe majdanoz.',
      en: 'Crispy fries with parmigiano and parsley.',
    },
    description: {
      sq: 'Patate të prera në shtëpi, të skuqura dy herë për të qenë krokante, me parmixhano të grirë dhe majdanoz. Shërbehen me salcë aioli.',
      en: 'Hand-cut fries, double-fried for extra crunch, with grated parmigiano and parsley. Served with aioli.',
    },
    ingredients: {
      sq: ['Patate', 'Parmixhano', 'Majdanoz', 'Salcë aioli'],
      en: ['Potatoes', 'Parmigiano', 'Parsley', 'Aioli'],
    },
    image: '/images/extras/patate.jpg',
    imageAlt: {
      sq: 'Patate të skuqura me parmixhano në një kosh metalik',
      en: 'Fries with parmigiano in a metal basket',
    },
    sizes: [
      { id: 'reg', label: { sq: 'Normale', en: 'Regular' }, price: 300 },
      { id: 'lg', label: { sq: 'E madhe', en: 'Large' }, price: 420 },
    ],
    vegetarian: true,
  },
  {
    id: 'krahe-bbq',
    slug: 'krahe-pule-bbq',
    categoryId: 'extras',
    name: { sq: 'Krahë pule BBQ', en: 'BBQ Chicken Wings' },
    shortDescription: {
      sq: 'Krahë pule të glazuar me BBQ dhe salcë me kos.',
      en: 'Chicken wings glazed in BBQ with a yoghurt dip.',
    },
    description: {
      sq: 'Krahë pule të marinuar gjatë natës, të pjekur në furrë dhe të glazuar me salcë BBQ të shtëpisë. Shërbehen me salcë me kos dhe barishte.',
      en: 'Chicken wings marinated overnight, oven-roasted and glazed with our house BBQ sauce. Served with a yoghurt and herb dip.',
    },
    ingredients: {
      sq: ['Krahë pule', 'Salcë BBQ', 'Susam', 'Salcë me kos'],
      en: ['Chicken wings', 'BBQ sauce', 'Sesame', 'Yoghurt dip'],
    },
    image: '/images/extras/krahe-bbq.jpg',
    imageAlt: {
      sq: 'Krahë pule të glazuar me BBQ me salcë të bardhë anash',
      en: 'BBQ-glazed chicken wings with a white dip on the side',
    },
    sizes: [
      { id: '6', label: { sq: '6 copë', en: '6 pieces' }, price: 550 },
      { id: '12', label: { sq: '12 copë', en: '12 pieces' }, price: 990 },
    ],
  },
  {
    id: 'kafshata-pule',
    slug: 'kafshata-pule',
    categoryId: 'extras',
    name: { sq: 'Kafshata pule pikante', en: 'Spicy Chicken Bites' },
    shortDescription: {
      sq: 'Copa pule krokante me erëza pikante dhe salcë kremoze.',
      en: 'Crispy chicken bites with spicy seasoning and a creamy dip.',
    },
    description: {
      sq: 'Copa fileto pule të veshura me erëza pikante, krokante nga jashtë dhe të buta nga brenda. Shërbehen me salcë kremoze me hudhër.',
      en: 'Pieces of chicken breast coated in spicy seasoning, crisp outside and tender inside. Served with a creamy garlic dip.',
    },
    ingredients: {
      sq: ['Fileto pule', 'Erëza pikante', 'Koriandër', 'Salcë me hudhër'],
      en: ['Chicken breast', 'Spicy seasoning', 'Coriander', 'Garlic dip'],
    },
    image: '/images/extras/kafshata-pule.jpg',
    imageAlt: {
      sq: 'Kafshata pule pikante me koriandër dhe salcë kremoze',
      en: 'Spicy chicken bites with coriander and a creamy dip',
    },
    sizes: singleSize(480, '250 g'),
    spicy: true,
  },
  {
    id: 'caesar',
    slug: 'sallate-caesar',
    categoryId: 'extras',
    name: { sq: 'Sallatë Caesar', en: 'Caesar Salad' },
    shortDescription: {
      sq: 'Marule romane, kruton, parmixhano dhe salcë Caesar.',
      en: 'Romaine lettuce, croutons, parmigiano and Caesar dressing.',
    },
    description: {
      sq: 'Marule romane krokante, kruton të pjekur në shtëpi, ashkla parmixhano dhe salcë Caesar e bërë nga ne. Mund ta shoqëroni me pulë të pjekur.',
      en: 'Crisp romaine lettuce, house-baked croutons, shaved parmigiano and our own Caesar dressing. Can be ordered with grilled chicken.',
    },
    ingredients: {
      sq: ['Marule romane', 'Kruton', 'Parmixhano', 'Salcë Caesar'],
      en: ['Romaine lettuce', 'Croutons', 'Parmigiano', 'Caesar dressing'],
    },
    image: '/images/extras/caesar.jpg',
    imageAlt: {
      sq: 'Sallatë Caesar me kruton dhe salcë mbi pjatë të bardhë',
      en: 'Caesar salad with croutons and dressing on a white plate',
    },
    sizes: [
      { id: 'classic', label: { sq: 'Klasike', en: 'Classic' }, price: 520 },
      { id: 'chicken', label: { sq: 'Me pulë', en: 'With chicken' }, price: 690 },
    ],
  },

  /* ───────────── Drinks ───────────── */
  {
    id: 'limonade',
    slug: 'limonade-shtepie',
    categoryId: 'drinks',
    name: { sq: 'Limonadë shtëpie', en: 'Homemade Lemonade' },
    shortDescription: {
      sq: 'Limon i shtrydhur, nenexhik dhe pak mjaltë.',
      en: 'Freshly squeezed lemon, mint and a touch of honey.',
    },
    description: {
      sq: 'Limonadë e përgatitur çdo ditë me limonë të shtrydhur, nenexhik të freskët dhe pak mjaltë.',
      en: 'Lemonade made every day with freshly squeezed lemons, fresh mint and a little honey.',
    },
    ingredients: { sq: ['Limon', 'Nenexhik', 'Mjaltë', 'Ujë'], en: ['Lemon', 'Mint', 'Honey', 'Water'] },
    image: '/images/drinks/limonade.jpg',
    imageAlt: { sq: 'Gotë limonade me feta limoni dhe nenexhik', en: 'Glass of lemonade with lemon slices and mint' },
    sizes: singleSize(280, '400 ml', { sq: 'Gotë', en: 'Glass' }),
    vegetarian: true,
  },
  {
    id: 'portokall',
    slug: 'leng-portokalli',
    categoryId: 'drinks',
    name: { sq: 'Lëng portokalli i freskët', en: 'Fresh Orange Juice' },
    shortDescription: { sq: 'Portokaj të shtrydhur në çast.', en: 'Oranges squeezed to order.' },
    description: {
      sq: '100% portokaj të shtrydhur në momentin e porosisë, pa sheqer të shtuar.',
      en: '100% oranges squeezed when you order, with no added sugar.',
    },
    ingredients: { sq: ['Portokaj të freskët'], en: ['Fresh oranges'] },
    image: '/images/drinks/portokall.jpg',
    imageAlt: { sq: 'Gotë e gjatë me lëng portokalli dhe fetë limoni', en: 'Tall glass of orange juice with a lemon slice' },
    sizes: singleSize(320, '330 ml', { sq: 'Gotë', en: 'Glass' }),
    vegetarian: true,
  },
  {
    id: 'shalqi',
    slug: 'freskuese-shalqiri',
    categoryId: 'drinks',
    name: { sq: 'Freskuese shalqiri', en: 'Watermelon Cooler' },
    shortDescription: { sq: 'Shalqi, lime dhe nenexhik me akull.', en: 'Watermelon, lime and mint over ice.' },
    description: {
      sq: 'Pije freskuese e stinës me shalqi të freskët, lime dhe nenexhik, e shërbyer me shumë akull.',
      en: 'A seasonal cooler of fresh watermelon, lime and mint, served over plenty of ice.',
    },
    ingredients: { sq: ['Shalqi', 'Lime', 'Nenexhik', 'Akull'], en: ['Watermelon', 'Lime', 'Mint', 'Ice'] },
    image: '/images/drinks/shalqi.jpg',
    imageAlt: { sq: 'Gotë me pije shalqiri, lime dhe akull', en: 'Glass of watermelon cooler with lime and ice' },
    sizes: singleSize(350, '400 ml', { sq: 'Gotë', en: 'Glass' }),
    vegetarian: true,
  },
  {
    id: 'cola',
    slug: 'coca-cola',
    categoryId: 'drinks',
    name: { sq: 'Coca-Cola', en: 'Coca-Cola' },
    shortDescription: { sq: 'Kanoçe e ftohtë.', en: 'Chilled can.' },
    description: { sq: 'Coca-Cola klasike ose Zero, e ftohtë.', en: 'Classic or Zero Coca-Cola, served chilled.' },
    ingredients: { sq: ['Pije e gazuar'], en: ['Soft drink'] },
    image: '/images/drinks/cola.jpg',
    imageAlt: { sq: 'Kanoçe Coca-Cola mbi akull', en: 'Cans of Coca-Cola on ice' },
    sizes: [
      { id: 'can', label: { sq: 'Kanoçe', en: 'Can' }, detail: '330 ml', price: 180 },
      { id: 'bottle', label: { sq: 'Shishe', en: 'Bottle' }, detail: '1.5 L', price: 350 },
    ],
    vegetarian: true,
  },
  {
    id: 'uje',
    slug: 'uje',
    categoryId: 'drinks',
    name: { sq: 'Ujë natyral', en: 'Still Water' },
    shortDescription: { sq: 'Ujë burimi.', en: 'Spring water.' },
    description: { sq: 'Ujë natyral burimi.', en: 'Natural spring water.' },
    ingredients: { sq: ['Ujë burimi'], en: ['Spring water'] },
    image: '/images/drinks/uje.jpg',
    imageAlt: { sq: 'Shishe uji mbi tavolinë', en: 'Bottle of water on a table' },
    sizes: [
      { id: 'small', label: { sq: 'E vogël', en: 'Small' }, detail: '0.5 L', price: 100 },
      { id: 'large', label: { sq: 'E madhe', en: 'Large' }, detail: '1.5 L', price: 180 },
    ],
    vegetarian: true,
  },
  {
    id: 'birre',
    slug: 'birre',
    categoryId: 'drinks',
    name: { sq: 'Birrë e ftohtë', en: 'Cold Beer' },
    shortDescription: { sq: 'Birrë lager vendi. Vetëm për 18+.', en: 'Local lager. 18+ only.' },
    description: {
      sq: 'Birrë lager e ftohtë, e shërbyer vetëm për klientë mbi 18 vjeç. Për dërgesat mund t’ju kërkohet dokument identifikimi.',
      en: 'Cold lager, served only to customers aged 18 or over. Proof of age may be requested on delivery.',
    },
    ingredients: { sq: ['Birrë lager'], en: ['Lager beer'] },
    image: '/images/drinks/birre.jpg',
    imageAlt: { sq: 'Krikëll birre e ftohtë me shkumë', en: 'Frosty mug of beer with foam' },
    sizes: [
      { id: '330', label: { sq: 'Shishe', en: 'Bottle' }, detail: '330 ml', price: 250 },
      { id: '500', label: { sq: 'Krikëll', en: 'Pint' }, detail: '500 ml', price: 350 },
    ],
    vegetarian: true,
  },

  /* ───────────── Desserts ───────────── */
  {
    id: 'tiramisu',
    slug: 'tiramisu',
    categoryId: 'desserts',
    name: { sq: 'Tiramisu', en: 'Tiramisu' },
    shortDescription: { sq: 'Mascarpone, kafe espresso dhe kakao.', en: 'Mascarpone, espresso and cocoa.' },
    description: {
      sq: 'Receta klasike italiane: biskota savoiardi të njomura në espresso, krem mascarpone dhe kakao e hidhur. E përgatitur çdo mëngjes.',
      en: 'The classic Italian recipe: savoiardi biscuits soaked in espresso, mascarpone cream and bitter cocoa. Made fresh every morning.',
    },
    ingredients: { sq: ['Mascarpone', 'Espresso', 'Savoiardi', 'Kakao'], en: ['Mascarpone', 'Espresso', 'Savoiardi', 'Cocoa'] },
    image: '/images/desserts/tiramisu.jpg',
    imageAlt: { sq: 'Copë tiramisu me kakao mbi pjatë', en: 'Slice of tiramisu dusted with cocoa on a plate' },
    sizes: singleSize(380),
    vegetarian: true,
    featured: false,
    badge: 'bestseller',
  },
  {
    id: 'cheesecake',
    slug: 'cheesecake-boronice',
    categoryId: 'desserts',
    name: { sq: 'Cheesecake me boronica', en: 'Blueberry Cheesecake' },
    shortDescription: { sq: 'Krem djathi i butë me salcë boronice.', en: 'Smooth cream cheese with blueberry topping.' },
    description: {
      sq: 'Cheesecake i pjekur ngadalë mbi bazë biskote me gjalpë, i mbuluar me boronica të gatuara në shtëpi.',
      en: 'Slow-baked cheesecake on a buttery biscuit base, topped with house-made blueberry compote.',
    },
    ingredients: { sq: ['Krem djathi', 'Biskotë', 'Boronica'], en: ['Cream cheese', 'Biscuit base', 'Blueberries'] },
    image: '/images/desserts/cheesecake.jpg',
    imageAlt: { sq: 'Copë cheesecake me boronica mbi pjatë qeramike', en: 'Slice of blueberry cheesecake on a ceramic plate' },
    sizes: singleSize(420),
    vegetarian: true,
  },
  {
    id: 'brownie',
    slug: 'brownie-me-akullore',
    categoryId: 'desserts',
    name: { sq: 'Brownie me akullore', en: 'Brownie with Ice Cream' },
    shortDescription: { sq: 'Brownie i ngrohtë me çokollatë dhe akullore vanilje.', en: 'Warm chocolate brownie with vanilla ice cream.' },
    description: {
      sq: 'Brownie i ngrohtë me çokollatë të zezë, i shërbyer me dy topa akullore vanilje dhe salcë çokollate.',
      en: 'Warm dark-chocolate brownie served with two scoops of vanilla ice cream and chocolate sauce.',
    },
    ingredients: { sq: ['Çokollatë e zezë', 'Akullore vanilje', 'Salcë çokollate'], en: ['Dark chocolate', 'Vanilla ice cream', 'Chocolate sauce'] },
    image: '/images/desserts/brownie.jpg',
    imageAlt: { sq: 'Brownie me çokollatë dhe topa akullore', en: 'Chocolate brownie topped with scoops of ice cream' },
    sizes: singleSize(450),
    vegetarian: true,
  },
  {
    id: 'panna-cotta',
    slug: 'panna-cotta',
    categoryId: 'desserts',
    name: { sq: 'Panna Cotta me luleshtrydhe', en: 'Strawberry Panna Cotta' },
    shortDescription: { sq: 'Krem vanilje me luleshtrydhe të freskëta.', en: 'Vanilla cream with fresh strawberries.' },
    description: {
      sq: 'Panna cotta e butë me vanilje, e shërbyer në kavanoz me luleshtrydhe të freskëta dhe salcë frutash.',
      en: 'Silky vanilla panna cotta served in a jar with fresh strawberries and fruit coulis.',
    },
    ingredients: { sq: ['Krem qumështi', 'Vanilje', 'Luleshtrydhe'], en: ['Cream', 'Vanilla', 'Strawberries'] },
    image: '/images/desserts/panna-cotta.jpg',
    imageAlt: { sq: 'Kavanoza me panna cotta dhe luleshtrydhe', en: 'Jars of panna cotta with strawberries' },
    sizes: singleSize(380),
    vegetarian: true,
  },
  {
    id: 'krepe',
    slug: 'krepe-me-luleshtrydhe',
    categoryId: 'desserts',
    name: { sq: 'Krepë me luleshtrydhe', en: 'Strawberry Crêpes' },
    shortDescription: { sq: 'Krepë të holla me krem dhe luleshtrydhe.', en: 'Thin crêpes with cream and strawberries.' },
    description: {
      sq: 'Krepë të holla të mbushura me krem kakao me lajthi, të shërbyera me krem të rrahur dhe luleshtrydhe.',
      en: 'Thin crêpes filled with cocoa-hazelnut spread, served with whipped cream and strawberries.',
    },
    ingredients: { sq: ['Krepë', 'Krem kakao me lajthi', 'Krem i rrahur', 'Luleshtrydhe'], en: ['Crêpes', 'Cocoa-hazelnut spread', 'Whipped cream', 'Strawberries'] },
    image: '/images/desserts/krepe.jpg',
    imageAlt: { sq: 'Krepë të mbështjella me krem të rrahur dhe luleshtrydhe', en: 'Rolled crêpes with whipped cream and strawberries' },
    sizes: singleSize(400),
    vegetarian: true,
  },
];

export const products: Product[] = drafts.map((d, i) => ({
  ...d,
  vegetarian: d.vegetarian ?? false,
  featured: d.featured ?? false,
  available: d.available ?? true,
  sortOrder: i + 1,
}));
