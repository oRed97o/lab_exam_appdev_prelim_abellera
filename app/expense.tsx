export type Category = 'Food' | 'Transpo' | 'Bills';

export type FilterCategory = 'All' | Category;

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
}

export const CATEGORY_EMOJI: Record<Category, string> = {
  Food: '🍟',
  Transpo: '🚗',
  Bills: '💵',
};

export const CATEGORIES: Category[] = ['Food', 'Transpo', 'Bills'];
