import { serverRepository } from '../repositories/serverRepository.js'
/**
 * Service layer for servers.
 */
export const serverService = {
  /** @returns {Promise<import('../types/jsdoc/typedefs').ApiResult>} */
  async listServers(){
    try{ const data=await serverRepository.getAll(); return {success:true, data} }catch(e){ return {success:false, data:[], error:e.message} }
  },
  async getServer(id){
    const data=await serverRepository.getById(id)
    if(!data) return {success:false, data:null, error:'Server tidak ditemukan'}
    return {success:true, data}
  }
}
