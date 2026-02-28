import * as apiModel from './api/character.api-model';
import * as viewModel from './character.vm';

export const mapCharacterFromApiToVm = (
  character: apiModel.Character
): viewModel.Character => ({
  ...character,
  id: character.id.toString(),
  name: character.name,
  status: character.status,
  species: character.species,
  gender: character.gender,
  origin: character.origin ? character.origin.name : '',
  picture: character.image,
  bestSentence: character.bestSentence || '',
});

export const mapCharacterFromVmToApi = (
  character: viewModel.Character
): apiModel.Character =>
  ({
    ...character,
    id: Number(character.id),
    name: character.name,
    status: character.status,
    species: character.species,
    gender: character.gender,
    origin: {
      name: character.origin,
      url: '',
    },
    image: character.picture,
    bestSentence: character.bestSentence,
  }) as unknown as apiModel.Character;
