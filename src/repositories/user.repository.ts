import { User } from '../model/authModel/user.model';

// A REPOSITORY is the only place that talks to the database for one kind of data.
// The service asks the repository ("find this user"); it never writes database queries itself.
export class UserRepository {
  async findByEmail(email: string) {
    return User.findOne({ email });
  }

  // The password is hidden by default (select:false), so login must ask for it with '+password'.
  async findByEmailWithPassword(email: string) {
    return User.findOne({ email }).select('+password');
  }

  async findById(id: string) {
    return User.findById(id);
  }

  async create(data: { name: string; email: string; password: string }) {
    return User.create(data);
  }
}