/** @type {import('../types/jsdoc/typedefs').Server[]} */
export const servers = [
  { id:'1', name:'Main Server', ip:'192.168.1.10', status:'online', specs:'2 vCPU · 4 GB · 50 GB', cpu:42, ram:68, storage:35, region:'SG', icon:'server' },
  { id:'2', name:'Backup Server', ip:'192.168.1.11', status:'online', specs:'1 vCPU · 2 GB · 20 GB', cpu:28, ram:45, storage:60, region:'ID', icon:'cloud' },
  { id:'3', name:'Game Server', ip:'192.168.1.12', status:'online', specs:'4 vCPU · 8 GB · 100 GB', cpu:76, ram:82, storage:44, region:'US', icon:'game' },
  { id:'4', name:'Website Server', ip:'192.168.1.13', status:'online', specs:'2 vCPU · 4 GB · 50 GB', cpu:55, ram:60, storage:70, region:'EU', icon:'globe' },
  { id:'5', name:'Bot Server', ip:'192.168.1.14', status:'online', specs:'1 vCPU · 1 GB · 10 GB', cpu:33, ram:40, storage:20, region:'SG', icon:'bot' },
]
