import * as React from 'react';
import { CharacterEntityVm } from './character-collection.vm';
import { CharacterCard } from './components/character-card.component';
import * as classes from './character-collection.styles';
import { CharacterFilters } from './api/character-collection.api-model';

interface Props {
  characterCollection: CharacterEntityVm[];
  onDetails: (id: number) => void;
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
  filters: CharacterFilters;
  onFilterChange: (newFilters: CharacterFilters) => void;
}

export const CharacterCollectionComponent: React.FunctionComponent<Props> = (
  props
) => {
  const {
    characterCollection,
    onDetails,
    page,
    totalPages,
    onPageChange,
    filters,
    onFilterChange,
  } = props;

  const [localFilters, setLocalFilters] = React.useState(filters);

  const handleInputChange = (field: keyof CharacterFilters) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setLocalFilters({ ...localFilters, [field]: e.target.value });
  };

  const handleSearch = () => {
    onFilterChange(localFilters);
  };

  return (
    <div className={classes.root}>
      <div className={classes.searchContainer}>
        <input
          placeholder="Search by name"
          value={localFilters.name}
          onChange={handleInputChange('name')}
        />
        <button onClick={handleSearch}>Search</button>
      </div>
      <ul className={classes.list}>
        {characterCollection.map((character) => (
          <li key={character.id}>
            <CharacterCard character={character} onDetails={onDetails} />
          </li>
        ))}
      </ul>
      <div className={classes.pagination}>
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
        >
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};
