import { userRepository } from '../repositories/userRepository.js'
export const userService = {
  async listUsers(){ const data=await userRepository.getAll(); return {success:true, data} }
}
