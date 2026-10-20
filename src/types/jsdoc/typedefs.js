/**
 * @typedef {Object} Server
 * @property {string} id
 * @property {string} name
 * @property {string} ip
 * @property {'online'|'offline'|'maintenance'} status
 * @property {string} specs
 * @property {number} cpu
 * @property {number} ram
 * @property {number} storage
 * @property {string} region
 */

/**
 * @typedef {Object} Activity
 * @property {string} id
 * @property {string} title
 * @property {string} time
 * @property {'server'|'app'|'backup'|'user'} type
 */

/**
 * @typedef {Object} ApiResult
 * @property {boolean} success
 * @property {*} data
 * @property {string} [error]
 */
