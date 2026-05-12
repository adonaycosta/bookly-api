import { User } from "@/repositories/users-repository.js";

export class UserPresenter {
  static toHTTP(user: User) {
    return {
      id: user.id,
      name: user.name,
      email: user.email.getValue(),
    };
  }
}
