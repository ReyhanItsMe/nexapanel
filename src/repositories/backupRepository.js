import { backups } from '../data/backups.js'
export const backupRepository = {
  async getAll(){ await new Promise(r=>setTimeout(r,180)); return backups; },
}
