import type { ProductInput, SizeInput } from './types';

export const PIZZA_SIZES: SizeInput[] = [
  { size_code: 's', label_sq: 'E vogël', label_en: 'Small', detail: '26 cm', price: 0 },
  { size_code: 'm', label_sq: 'Mesatare', label_en: 'Medium', detail: '30 cm', price: 0 },
  { size_code: 'l', label_sq: 'E madhe', label_en: 'Large', detail: '36 cm', price: 0 },
  { size_code: 'xl', label_sq: 'Familjare', label_en: 'Family', detail: '45 cm', price: 0 },
];
export const SINGLE_SIZE: SizeInput[] = [{ size_code: 'std', label_sq: 'Porcion', label_en: 'Portion', detail: '', price: 0 }];

export function emptyProduct(categoryId: string, sortOrder: number, isPizza: boolean): ProductInput {
  return {
    id: '', slug: '', category_id: categoryId, name_sq: '', name_en: '',
    short_description_sq: '', short_description_en: '', description_sq: '', description_en: '',
    ingredients_sq: [], ingredients_en: [], image_url: '', image_alt_sq: '', image_alt_en: '',
    vegetarian: false, spicy: false, featured: false, available: true, badge: '', sort_order: sortOrder,
    sizes: (isPizza ? PIZZA_SIZES : SINGLE_SIZE).map((s) => ({ ...s })),
  };
}

