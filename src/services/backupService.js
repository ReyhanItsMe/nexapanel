import { backupRepository } from '../repositories/backupRepository.js'
export const backupService = {
  async listBackups(){ const data=await backupRepository.getAll(); return {success:true, data} }
}
