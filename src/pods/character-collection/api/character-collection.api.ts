import axios from 'axios';
import { CharacterEntityApi } from './character-collection.api-model';
import { graphql } from '#core/api';
import { CHARACTER_CARD_FRAGMENT } from './character-collection.fragment';

const url = '/api/character';

interface GetCharacterCollectionResponse {
  characters: CharacterEntityApi[];
}

export const getCharacterCollection = async (): Promise<CharacterEntityApi[]> => {
  const query = `
    ${CHARACTER_CARD_FRAGMENT}
    query {
      characters {
        ...CharacterCard
      }
    }
  `;

  const { characters } = await graphql<GetCharacterCollectionResponse>({
    query,
  });

  return characters;
};

export const deleteCharacter = async (id: string): Promise<boolean> => {
  await axios.delete(`${url}/${id}`);
  return true;
};