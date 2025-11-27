import { ApolloServer } from "@apollo/server";
import { typeDefs } from "./typedefs.js";
import { resolvers } from "./resolvers.js";
import { startStandaloneServer } from "@apollo/server/standalone";

const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: process.env.NODE_ENV === 'development',
});

const { url } = await startStandaloneServer(server, {
  listen: { port: process.env.PORT},
});

console.log(`🚀 GraphQL Server is running at: ${url}`);