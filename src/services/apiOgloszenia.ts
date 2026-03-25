import supabase from './supabase';

export async function getOgloszeniaAPI() {
  const { data, error } = await supabase
    .from('ogloszenia')
    .select('*')
    .single();

  if (error) {
    throw new Error(
      'Nie udało się pobrać ogłoszeń parafialnych... Spróbuj ponownie później',
    );
  }

  const ogloszeniaParsed: {
    tytul: string;
    ogloszenia: { ogloszenie: string }[];
  } = JSON.parse(data.ogloszenia);

  return ogloszeniaParsed;
}
