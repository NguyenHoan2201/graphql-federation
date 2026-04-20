import { Resolver, ResolveReference } from '@nestjs/graphql';

@Resolver('User')
export class UserResolver {
  private users = [
    { id: 'u1', name: 'Alice' },
    { id: 'u2', name: 'Bob' },
  ];

  @ResolveReference()
  resolveReference(ref: { id: string }) {
    return this.users.find((u) => u.id === ref.id);
  }
}
