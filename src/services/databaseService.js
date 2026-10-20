import { databaseRepository } from '../repositories/databaseRepository.js'
export const databaseService = {
  async listDatabases(){ const data=await databaseRepository.getAll(); return {success:true, data} }
}
