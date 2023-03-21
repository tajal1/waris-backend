import { checkFileExtension } from '../checkFileExtension'
import { PROJ_CONFIG } from '../../../config/project.config'

const allowedExtensions = PROJ_CONFIG.FILE.EXTENSIONS

describe('checkFileExtension', () => {
    test('returns true when the file extension matches one of the allowed extensions using "mimetype" key', () => {
        const file = {
            mimetype: 'image/png'
        }
        const result = checkFileExtension(file, allowedExtensions)
        expect(result).toBe(true)
    })

    test('returns true when the file extension matches one of the allowed extensions using "path" key', () => {
        const file = {
            path: '/path/to/file.jpg'
        }
        const result = checkFileExtension(file, allowedExtensions, 'path')
        expect(result).toBe(true)
    })

    test('returns false when the file extension does not match any of the allowed extensions', () => {
        const file = {
            mimetype: 'text/plain'
        }
        const result = checkFileExtension(file, allowedExtensions)
        expect(result).toBe(false)
    })
})
