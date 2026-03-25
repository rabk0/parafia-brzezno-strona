import supabase from './supabase';

import { Harmonogram } from '../utils/types';

export async function getIntencjeAPI() {
  const { data, error } = await supabase.from('intencje').select('*').single();

  if (error) {
    throw new Error(
      'Nie udało się pobrać intencji... Spróbuj ponownie później',
    );
  }

  const intencjeParsed: Harmonogram = JSON.parse(data.harmonogram);

  return intencjeParsed;
}
