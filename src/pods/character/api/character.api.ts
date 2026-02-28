import axios from 'axios';
import { Character } from './character.api-model';

export const getCharacter = async (id: string): Promise<Character> => {
  const { data } = await axios.get(`http://localhost:3000/api/character/${id}`);
  return data;
};

export const saveCharacter = async (character: Character): Promise<boolean> => {
  await axios.put(`http://localhost:3000/api/character/${character.id}`, character);
  return true;
};
