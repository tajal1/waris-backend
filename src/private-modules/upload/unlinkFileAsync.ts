const fs = require('fs')
const { promisify } = require('util')

export const unlinkFileAsync = promisify(fs.unlink)
