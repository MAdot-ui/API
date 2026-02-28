import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as api from './api';
import { createEmptyCharacter, Character } from './character.vm';
import { mapCharacterFromApiToVm } from './character.mappers';
import { CharacterComponent } from './character.component';
import Button from '@mui/material/Button';

export const CharacterContainer: React.FunctionComponent = () => {
  const [character, setCharacter] = React.useState<Character>(createEmptyCharacter());
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const handleLoadCharacter = async () => {
    if (id) {
      const apiCharacter = await api.getCharacter(id);
      setCharacter(mapCharacterFromApiToVm(apiCharacter));
    }
  };

  React.useEffect(() => {
    handleLoadCharacter();
  }, [id]);

  return (
    <div>
      <Button variant="contained" onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>
        Back to list
      </Button>
      <CharacterComponent character={character} />
    </div>
  );
};
