// product.resolver.ts
import { Resolver, Query, ResolveReference } from '@nestjs/graphql';

@Resolver('Product')
export class ProductResolver {
  private _products = [
    { id: 'p1', name: 'Laptop', price: 1000 },
    { id: 'p2', name: 'Phone', price: 500 },
  ];

  @Query()
  products() {
    return this._products;
  }

  @ResolveReference()
  resolveReference(ref: { id: string }) {
    return this._products.find(p => p.id === ref.id);
  }
}
