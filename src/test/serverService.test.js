import { describe, it, expect } from 'vitest'
import { serverService } from '../services/serverService.js'

describe('serverService', ()=>{
  it('lists servers', async ()=>{
    const res = await serverService.listServers()
    expect(res.success).toBe(true)
    expect(res.data.length).toBeGreaterThan(0)
  })
  it('returns error for unknown id', async ()=>{
    const res = await serverService.getServer('999')
    expect(res.success).toBe(false)
  })
})
