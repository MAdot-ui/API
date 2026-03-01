
import { buildSchema as graphql } from 'graphql';

export const schema = graphql(`
  type Character {
    id: String!
    name: String!
    status: String!
    species: String!
    gender: String!
    origin: String!
    picture: String!
    bestSentence: String!
  }

  type Query {
    characters: [Character!]!
    character(id: ID!): Character!
  }
    
  input CharacterInput {
    id: ID!
    name: String!
    status: String!
    species: String!
    gender: String!
    origin: String!
    picture: String!
    bestSentence: String!
  }
  type Mutation {
    saveCharacter(character: CharacterInput!): Boolean
  }
`);
