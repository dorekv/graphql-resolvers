import { ApolloServer } from "@apollo/server";
import { typeDefs } from "./typedefs.js";
import { resolvers } from "./resolvers.js";
import { startStandaloneServer } from "@apollo/server/standalone";

import db from "./db.js"

const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: process.env.NODE_ENV === 'development',
});

const { url } = await startStandaloneServer(server, {
  listen: { port: process.env.PORT},

  context: ({req}) => {
    const token = req.headers.authorization || '';
    const user = { name: "Demo User" }; // getUser(token);
    const cash = new Map();

    return { db, user, cash };
  }
});

console.log(`🚀 GraphQL Server is running at: ${url}`);