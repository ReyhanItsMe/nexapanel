import { activities } from '../data/activities.js'
export const activityRepository = {
  async getAll(){ await new Promise(r=>setTimeout(r,120)); return activities; },
}
