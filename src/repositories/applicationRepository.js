import { applications } from '../data/applications.js'
export const applicationRepository = {
  async getAll(){ await new Promise(r=>setTimeout(r,180)); return applications; },
}
