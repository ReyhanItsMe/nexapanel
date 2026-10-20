import { activityRepository } from '../repositories/activityRepository.js'
export const activityService = {
  async listActivities(){ const data=await activityRepository.getAll(); return {success:true, data} }
}
