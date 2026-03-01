import { characters as initialCharacters } from '../mock-data.js';
import { Character, CharacterEdit } from './models/index.js';

export let characters: Character[] = [...initialCharacters];

export const getCharacterList = async (): Promise<Character[]> => {
    return characters;
};

export const getCharacter = async (id: string | number): Promise<Character | undefined> => {
    return characters.find((c) => c.id === Number(id));
};

export const insertCharacter = async (character: CharacterEdit): Promise<void> => {
    const newCharacter: Character = {
        ...character,
        id: characters.length + 1,
    } as Character;
    characters = [...characters, newCharacter];
};

export const updateCharacter = async (character: CharacterEdit): Promise<void> => {
    characters = characters.map((c) =>
        c.id === character.id ? { ...c, ...character } : c
    );
};
