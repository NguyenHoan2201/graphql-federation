import { ResolveField, Parent, Resolver, Query } from '@nestjs/graphql';

@Resolver('Order')
export class OrderResolver {
  private _orders = [
    {
      id: 'o1',
      userId: 'u1',
      items: [
        { productId: 'p1', quantity: 1 },
        { productId: 'p2', quantity: 2 },
      ],
    },
  ];

  @Query()
  orders() {
    return this._orders;
  }

  @ResolveField('user')
  user(@Parent() order) {
    return { __typename: 'User', id: order.userId };
  }

  @ResolveField('items')
  items(@Parent() order) {
    return order.items;
  }
}
