import * as React from 'react';
import { CharacterEntityVm } from './character-collection.vm';
import { getCharacterCollection } from './api';
import { mapFromApiToVm } from './character-collection.mapper';
import { mapToCollection } from '#common/mappers';

import { CharacterFilters } from './api/character-collection.api-model';

export const useCharacterCollection = () => {
  const [characterCollection, setCharacterCollection] = React.useState<
    CharacterEntityVm[]
  >([]);
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(0);
  const [totalCount, setTotalCount] = React.useState(0);
  const [filters, setFilters] = React.useState<CharacterFilters>({
    name: '',
    status: '',
    species: '',
    type: '',
    gender: '',
  });

  const loadCharacterCollection = (
    page: number = 1,
    currentFilters: CharacterFilters = filters
  ) => {
    getCharacterCollection(page, currentFilters).then((result) => {
      setCharacterCollection(
        mapToCollection(result.results, mapFromApiToVm)
      );
      setPage(page);
      setTotalPages(result.info.pages);
      setTotalCount(result.info.count);
    });
  };

  return {
    characterCollection,
    loadCharacterCollection,
    page,
    totalPages,
    totalCount,
    filters,
    setFilters,
  };
};
