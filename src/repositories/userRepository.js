import { users } from '../data/users.js'
export const userRepository = {
  async getAll(){ await new Promise(r=>setTimeout(r,180)); return users; },
}
