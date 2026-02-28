import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Character } from './character.vm';
import * as classes from './character.styles';

interface Props {
  character: Character;
}

export const CharacterComponent: React.FunctionComponent<Props> = (props) => {
  const { character } = props;

  return (
    <Card className={classes.root} style={{ maxWidth: 400, margin: '0 auto' }}>
      <CardMedia
        component="img"
        image={character.image}
        alt={character.name}
      />
      <CardContent>
        <Typography gutterBottom variant="h4" component="h1">
          {character.name}
        </Typography>
        <Typography variant="body1" color="textSecondary" component="p">
          <strong>Status:</strong> {character.status}
        </Typography>
        <Typography variant="body1" color="textSecondary" component="p">
          <strong>Species:</strong> {character.species}
        </Typography>
        {character.type && (
          <Typography variant="body1" color="textSecondary" component="p">
            <strong>Type:</strong> {character.type}
          </Typography>
        )}
        <Typography variant="body1" color="textSecondary" component="p">
          <strong>Gender:</strong> {character.gender}
        </Typography>
        <Typography variant="body1" color="textSecondary" component="p">
          <strong>Origin:</strong> {character.origin}
        </Typography>
        <Typography variant="body1" color="textSecondary" component="p">
          <strong>Location:</strong> {character.location}
        </Typography>
      </CardContent>
    </Card>
  );
};
