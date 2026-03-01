import {
  CharacterCollectionApi,
  CharacterFilters,
} from './character-collection.api-model';

export const getCharacterCollection = async (
  page: number = 1,
  filters: CharacterFilters = {}
): Promise<CharacterCollectionApi> => {
  const queryParams = new URLSearchParams({
    page: page.toString(),
    ...Object.fromEntries(
      Object.entries(filters).filter(([_, v]) => v !== undefined && v !== '')
    ),
  });

  const response = await fetch(
    `http://localhost:3000/api/character?${queryParams.toString()}`
  );
  const data = await response.json();
  return data;
};
