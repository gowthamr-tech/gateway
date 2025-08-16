import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloGateway, IntrospectAndCompose } from '@apollo/gateway';
import { ApolloDriver } from '@nestjs/apollo';

@Module({
  imports: [
    GraphQLModule.forRootAsync({
      driver: ApolloDriver,
      useFactory: async () => {
        const gateway = new ApolloGateway({
          supergraphSdl: new IntrospectAndCompose({
            subgraphs: [
              // { name: 'product', url: 'http://localhost:4002/graphql' },
              { name: 'user', url: 'http://localhost:4001/graphql' },
            ],
          }),
        });
        return {
          gateway,
          path: '/graphql',
          // sortSchema:{
          //   origin:true
          // }
        };
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
