import { servers } from '../data/servers.js'
export const serverRepository = {
  async getAll(){ await new Promise(r=>setTimeout(r,180)); return servers; },
  async getById(id){ await new Promise(r=>setTimeout(r,150)); return servers.find(x=>x.id===id)||null; },
}
