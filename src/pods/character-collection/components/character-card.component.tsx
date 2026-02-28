import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import { CharacterEntityVm } from '../character-collection.vm';
import * as classes from './character-card.styles';

interface Props {
  character: CharacterEntityVm;
  onDetails: (id: number) => void;
}

export const CharacterCard: React.FunctionComponent<Props> = (props) => {
  const { character, onDetails } = props;

  return (
    <Card>
      <CardHeader
        title={character.name}
        subheader={`${character.species} - ${character.status}`}
      />
      <CardContent>
        <div className={classes.content}>
          <CardMedia
            image={character.picture}
            title={character.name}
            style={{ height: 0, paddingTop: '100%' }}
          />
          <Typography variant="subtitle1" gutterBottom style={{ marginTop: '1rem' }}>
            Gender: {character.gender}
            <br />
            Location: {character.location}
          </Typography>
        </div>
      </CardContent>
      <CardActions>
        <Button onClick={() => onDetails(character.id)} color="primary">
          View Details
        </Button>
      </CardActions>
    </Card>
  );
};
