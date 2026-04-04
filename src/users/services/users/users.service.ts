import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private fakeUsers = [{ username: 'Anson', email: 'anson@anson.com' }];
  fetchUsers() {
    return this.fakeUsers;
  }
}
