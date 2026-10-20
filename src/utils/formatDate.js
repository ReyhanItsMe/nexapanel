/**
 * Format a date to Indonesian locale.
 * @param {string|Date} date
 * @returns {string}
 */
export function formatDate(date){
  const d = new Date(date)
  return d.toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric' })
}
/**
 * Time ago helper.
 * @param {string} iso
 * @returns {string}
 */
export function timeAgo(iso){
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff/60000)
  if (mins < 1) return 'Baru saja'
  if (mins < 60) return `${mins} menit yang lalu`
  const hrs = Math.floor(mins/60)
  if (hrs < 24) return `${hrs} jam yang lalu`
  return `${Math.floor(hrs/24)} hari yang lalu`
}
