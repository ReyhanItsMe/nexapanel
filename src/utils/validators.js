/**
 * Validate server form.
 * @param {{name:string, ip:string}} data
 * @returns {{valid:boolean, errors:Object}}
 */
export function validateServerForm(data){
  const errors={}
  if(!data.name || data.name.length<3) errors.name='Nama minimal 3 karakter'
  if(!data.ip || !/^(\d{1,3}\.){3}\d{1,3}$/.test(data.ip)) errors.ip='IP tidak valid'
  return { valid: Object.keys(errors).length===0, errors }
}
