
import { getCharacterList, getCharacter, insertCharacter, updateCharacter } from '../db/index.js';
import { Character, CharacterEdit } from '../db/models/index.js';
interface SaveCharacterArgs {
    character: CharacterEdit;
}

export const resolvers = {
    characters: async (): Promise<Character[]> => {
        const characters = await getCharacterList();
        return characters;
    },
    character: async (args: { id: string }): Promise<Character | undefined> => {
        const character = await getCharacter(args.id);
        return character;
    },
    saveCharacter: async (args: SaveCharacterArgs): Promise<boolean> => {
        if (args.character.id) {
            await updateCharacter(args.character);
        } else {
            await insertCharacter(args.character);
        }
        return true;
    },
};
