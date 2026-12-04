import { supabase } from '@/lib/supabase';

export type Category = {
  id: number;
  slug: string;
  name: string;
  description: string;
  icon: string;
  sort_order: number;
};

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('id, slug, name, description, icon, sort_order')
    .order('sort_order');

  if (error) throw error;
  return data ?? [];
}
