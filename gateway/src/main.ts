/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { ApolloGateway, IntrospectAndCompose } from '@apollo/gateway';
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

async function bootstrap() {
  const gateway = new ApolloGateway({
    supergraphSdl: new IntrospectAndCompose({
      subgraphs: [
        { name: 'user', url: 'http://localhost:3001/graphql' },
        { name: 'product', url: 'http://localhost:3002/graphql' },
        { name: 'order', url: 'http://localhost:3003/graphql' },
      ],
    }),

    debug: true,

    experimental_didResolveQueryPlan({ queryPlan }) {
      console.log('🔥 Query Plan:\n', JSON.stringify(queryPlan, null, 2));
    },
  });

  const server = new ApolloServer({
    gateway,
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });

  console.log(`🚀 Gateway ready at ${url}`);
}

bootstrap();