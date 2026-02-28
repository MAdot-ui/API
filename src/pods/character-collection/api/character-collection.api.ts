import axios from 'axios';
import { CharacterEntityApi } from './character-collection.api-model';

export const getCharacterCollection = async (): Promise<CharacterEntityApi[]> => {
  const { data } = await axios.get('http://localhost:3000/api/character');
  return data.results;
};

export const deleteCharacter = async (id: string): Promise<boolean> => {
  return true;
};
