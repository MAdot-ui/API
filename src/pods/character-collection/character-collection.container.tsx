import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { linkRoutes } from '#core/router';
import { useCharacterCollection } from './character-collection.hook';
import { CharacterCollectionComponent } from './character-collection.component';

import { CharacterFilters } from './api/character-collection.api-model';

export const CharacterCollectionContainer = () => {
  const {
    characterCollection,
    loadCharacterCollection,
    page,
    totalPages,
    filters,
    setFilters,
  } = useCharacterCollection();
  const navigate = useNavigate();

  React.useEffect(() => {
    loadCharacterCollection(1);
  }, []);

  const handleDetails = (id: number) => {
    navigate(linkRoutes.editCharacter(id.toString()));
  };

  const handlePageChange = (newPage: number) => {
    loadCharacterCollection(newPage);
  };

  const handleFilterChange = (newFilters: CharacterFilters) => {
    setFilters(newFilters);
    loadCharacterCollection(1, newFilters);
  };

  return (
    <CharacterCollectionComponent
      characterCollection={characterCollection}
      onDetails={handleDetails}
      page={page}
      totalPages={totalPages}
      onPageChange={handlePageChange}
      filters={filters}
      onFilterChange={handleFilterChange}
    />
  );
};
