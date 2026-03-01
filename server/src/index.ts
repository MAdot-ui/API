import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';
import { serve } from '@hono/node-server';
import { characters } from './mock-data.js';
import { CharacterListResponse } from './model.js';

let db = {
  characters,
};

const app = new Hono();
app.use(logger());

app.use('/api/*', cors());

app.get('/api/character', async (context) => {
  const page = Number(context.req.query('page')) || 1;
  const name = context.req.query('name')?.toLowerCase();
  const status = context.req.query('status')?.toLowerCase();
  const species = context.req.query('species')?.toLowerCase();
  const type = context.req.query('type')?.toLowerCase();
  const gender = context.req.query('gender')?.toLowerCase();

  let filteredCharacters = db.characters;

  if (name) {
    filteredCharacters = filteredCharacters.filter((c) =>
      c.name.toLowerCase().includes(name)
    );
  }
  if (status) {
    filteredCharacters = filteredCharacters.filter(
      (c) => c.status.toLowerCase() === status
    );
  }
  if (species) {
    filteredCharacters = filteredCharacters.filter((c) =>
      c.species.toLowerCase().includes(species)
    );
  }
  if (type) {
    filteredCharacters = filteredCharacters.filter((c) =>
      c.type.toLowerCase().includes(type)
    );
  }
  if (gender) {
    filteredCharacters = filteredCharacters.filter(
      (c) => c.gender.toLowerCase() === gender
    );
  }

  const limit = 20;
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const totalCharacters = filteredCharacters.length;
  const totalPages = Math.ceil(totalCharacters / limit);

  const results = filteredCharacters.slice(startIndex, endIndex);

  const url = new URL(context.req.url);
  const next =
    page < totalPages
      ? `${url.origin}${url.pathname}?page=${page + 1}${name ? `&name=${name}` : ''
      }${status ? `&status=${status}` : ''}${species ? `&species=${species}` : ''
      }${type ? `&type=${type}` : ''}${gender ? `&gender=${gender}` : ''}`
      : null;
  const prev =
    page > 1
      ? `${url.origin}${url.pathname}?page=${page - 1}${name ? `&name=${name}` : ''
      }${status ? `&status=${status}` : ''}${species ? `&species=${species}` : ''
      }${type ? `&type=${type}` : ''}${gender ? `&gender=${gender}` : ''}`
      : null;

  const response: CharacterListResponse = {
    info: {
      count: totalCharacters,
      pages: totalPages,
      next,
      prev,
    },
    results,
  };
  return context.json(response);
});

app.get('/api/character/:id', (context) => {
  return context.json(
    db.characters.find((c) => c.id === Number(context.req.param('id')))
  );
});

app.put('/api/character/:id', async (context) => {
  const id = Number(context.req.param('id'));
  const character = await context.req.json();
  db.characters = db.characters.map((c) =>
    c.id === id ? { ...c, ...character } : c
  );
  return context.body(null, 204);
});

serve({ fetch: app.fetch, port: 3000 }, (info) => {
  console.log(`API running on ${info.port}`);
});
