import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';
import { serve } from '@hono/node-server';
import { getCharacterList, getCharacter, updateCharacter } from './db/index.js';
import { Character, CharacterEdit } from './db/models/index.js';
import { createHandler } from 'graphql-http/lib/use/express';
import express from 'express';
import path from 'node:path';
import { schema } from './graphql/schema.js';
import { resolvers } from './graphql/resolvers.js';


const GRAPHQL_PORT = 4000;
const expressApp = express();
expressApp.use(express.json());

expressApp.use('/', express.static(path.resolve(import.meta.dirname, '../public')));

const app = new Hono();
app.use(logger());

app.use('/api/*', cors());

app.get('/api/character', async (context) => {
  const characters = await getCharacterList();
  const response = {
    info: {
      count: characters.length,
    },
    results: characters,
  };
  return context.json(response);
});

app.get('/api/character/:id', async (context) => {
  const character = await getCharacter(context.req.param('id'));
  return context.json(character);
});

app.put('/api/character/:id', async (context) => {
  const id = Number(context.req.param('id'));
  const characterEdit: CharacterEdit = await context.req.json();
  await updateCharacter({ ...characterEdit, id });
  return context.body(null, 204);
});



expressApp.use('/graphql', createHandler({ schema, rootValue: resolvers }));
expressApp.use('/playground', async (req, res) => {
  res.sendFile(path.join(import.meta.dirname, './graphql/playground.html'));
});

serve({ fetch: app.fetch, port: 3000 }, (info) => {
  console.log(`API running on ${info.port}`);
});

expressApp.listen(GRAPHQL_PORT, () => {
  console.log(`Server running http://localhost:${GRAPHQL_PORT}`);
  console.log(
    `GraphQL Playground running at http://localhost:${GRAPHQL_PORT}/playground`
  );
  console.log(`GraphQL Server ready at por http://localhost:${GRAPHQL_PORT}/graphql`);
});
