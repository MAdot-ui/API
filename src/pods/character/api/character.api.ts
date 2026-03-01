import { Character } from './character.api-model';
import { graphql } from '#core/api';
import { CHARACTER_CARD_FRAGMENT } from '../../character-collection/api/character-collection.fragment';

interface GetCharacterResponse {
  character: Character;
};

interface SaveCharacterResponse {
  saveCharacter: boolean;
}

export const getCharacter = async (id: string): Promise<Character> => {
  const query = `
    ${CHARACTER_CARD_FRAGMENT}

    query {
      character(id: "${id}") {
        ...CharacterCard
      }
    }
  `;

  const { character } = await graphql<GetCharacterResponse>({
    query,
  });

  return character;
};




export const getCharacterCollection = async (): Promise<Character[]> => {
  const query = `
    ${CHARACTER_CARD_FRAGMENT}

    query {
      characters {
        ...CharacterCard
      }
    }
  `;

  const { characters } = await graphql<{ characters: Character[] }>({
    query,
  });

  return characters;
};

export const saveCharacter = async (character: Character): Promise<boolean> => {
  const query = `
    mutation($character: CharacterInput!) {
      saveCharacter(character: $character)
    }
  `;

  const { saveCharacter } = await graphql<SaveCharacterResponse>({
    query,
    variables: { character },
  });

  return saveCharacter;
};