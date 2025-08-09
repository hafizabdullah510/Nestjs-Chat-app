import { Injectable } from '@nestjs/common';
import { UserService } from '../users/user.service';
import { User } from '../users/entity/user.entity';
@Injectable()
export class WebhookService {
  constructor(private readonly userService: UserService) {}

  async createUser(user: User) {
    return this.userService.createUser(user);
  }
}
