import { AKTUALNOSCI_PAGE_RESULTS_AMOUNT } from '../utils/globalConstants';
import supabase from './supabase';

export interface ArtykulFinal {
  id: number;
  created_at: string;
  tytul: string;
  tresc: TrescFinal[];
  galeria: string[] | null;
  thumbnail: string | null;
}
export type TrescFinal = TextData | ImgUrl | Link;

interface TextData {
  type: 'h3' | 'p';
  data: string;
}
interface Link {
  type: 'a';
  data: { text: string; url: string };
}
interface ImgUrl {
  type: 'imgUrl';
  data: string;
}

/**
 * Gets 6 newest articles for the landing page
 */
export async function getArtykulyAPI() {
  const { data, error } = await supabase
    .from('artykuly')
    .select('*')
    .order('id', { ascending: false })
    .limit(6);

  if (error) {
    throw new Error(
      'Nie udało się pobrać artykułów... Spróbuj ponownie później',
    );
  }

  const artykulyParsed: ArtykulFinal[] = await Promise.all(
    data.map(async artykul => {
      return {
        ...artykul,
        tresc: JSON.parse(artykul.tresc),
        galeria: JSON.parse(artykul.galeria),
      };
    }),
  );

  return artykulyParsed;
}

/**
 * Gets articles and paginates them
 */
export async function getArtykulyPaginatedAPI(page: number) {
  let query = supabase
    .from('artykuly')
    .select('*', { count: 'exact' })
    .order('id', { ascending: false });

  const from = (page - 1) * AKTUALNOSCI_PAGE_RESULTS_AMOUNT;
  const to = from + AKTUALNOSCI_PAGE_RESULTS_AMOUNT - 1;

  query = query.range(from, to);

  const { data, count, error } = await query;

  if (error) {
    throw new Error(
      'Nie udało się pobrać artykułów... Spróbuj ponownie później',
    );
  }

  const artykulyParsed: ArtykulFinal[] = await Promise.all(
    data.map(async artykul => {
      return {
        ...artykul,
        tresc: JSON.parse(artykul.tresc),
        galeria: JSON.parse(artykul.galeria),
      };
    }),
  );

  return { artykulyParsed, count };
}

/**
 * Gets a single article by given id
 */
export async function getArtykulByIdAPI(id: string) {
  const { data, error } = await supabase
    .from('artykuly')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    throw new Error(
      `Nie udało się pobrać artykułu: ${id}... Spróbuj ponownie później`,
    );
  }

  const artykulParsed: ArtykulFinal = {
    ...data,
    tresc: JSON.parse(data.tresc),
    galeria: JSON.parse(data.galeria),
  };

  return artykulParsed;
}

/**
 * Gets a articles title and id that was published after given article id
 */
export async function getArtykulNextAPI(id: string) {
  type TitleAndId = { id: number; tytul: string; thumbnail: string | null };

  const { data, error } = await supabase
    .from('artykuly')
    .select('tytul, id, thumbnail')
    .lt('id', id)
    .order('id', { ascending: false })
    .limit(1)
    .single();

  if (error) {
    throw new Error(
      `Nie udało się pobrać artykułu: ${id}... Spróbuj ponownie później`,
    );
  }

  return data as TitleAndId;
}
