import { databases } from '../data/databases.js'
export const databaseRepository = {
  async getAll(){ await new Promise(r=>setTimeout(r,180)); return databases; },
}
