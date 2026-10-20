import { applicationRepository } from '../repositories/applicationRepository.js'
export const applicationService = {
  async listApplications(){ const data=await applicationRepository.getAll(); return {success:true, data} }
}
