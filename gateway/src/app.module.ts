import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,

      // 🔥 Schema-first
      typePaths: ['./**/*.graphql'],

      // 🔥 Generate TypeScript types từ schema
      definitions: {
        path: join(process.cwd(), 'src/generated/graphql/type.ts'),
        outputAs: 'class',
      },

      // endpoint
      path: '/graphql',

      // debug/dev
      playground: true,
      debug: true,

      // context (rất quan trọng sau này)
      context: () => ({}),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
