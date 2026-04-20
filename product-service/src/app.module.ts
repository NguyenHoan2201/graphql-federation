import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql';
import { join } from 'path';
import { ProductModule } from './graphql/product.module';
import {
  ApolloFederationDriver,
  ApolloFederationDriverConfig,
} from '@nestjs/apollo';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloFederationDriverConfig>({
      driver: ApolloFederationDriver,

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
    ProductModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
