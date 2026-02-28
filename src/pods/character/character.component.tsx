import React from 'react';
import { Formik, Form } from 'formik';
import Button from '@mui/material/Button';
import { TextFieldComponent } from '#common/components';
import { formValidation } from './character.validations';
import { Character } from './character.vm';
import * as classes from './character.styles';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { CardMedia } from '@mui/material';

interface Props {
  character: Character;
  onSave: (character: Character) => void;
  onNavigateBack: () => void;
}

export const CharacterComponent: React.FunctionComponent<Props> = (props) => {
  const { character, onSave, onNavigateBack } = props;

  return (

    <Card className={classes.root} style={{ maxWidth: 400, margin: '0 auto' }}>
      <CardMedia
        component="img"
        image={character.picture}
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

        <Typography variant="body1" color="textSecondary" component="p">
          <strong>Gender:</strong> {character.gender}
        </Typography>
        <Typography variant="body1" color="textSecondary" component="p">
          <strong>Origin:</strong> {character.origin}
        </Typography>

        <Formik
          onSubmit={onSave}
          initialValues={character}
          enableReinitialize={true}
          validate={formValidation.validateForm}
        >
          {() => (
            <Form className={classes.root}>
              <TextFieldComponent
                name="bestSentence"
                label="Best Sentence"
                multiline={true}
                rows={2}
              />
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <Button type="button" variant="outlined" color="primary" onClick={onNavigateBack}>
                  Back
                </Button>
                <Button type="submit" variant="contained" color="primary">
                  Save
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </CardContent>
    </Card>
  );
};
