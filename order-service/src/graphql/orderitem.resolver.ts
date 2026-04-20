import { Parent, ResolveField, Resolver } from '@nestjs/graphql';

@Resolver('OrderItem')
export class OrderItemResolver {
  @ResolveField('product')
  product(@Parent() item) {
    return { __typename: 'Product', id: item.productId };
  }
}
