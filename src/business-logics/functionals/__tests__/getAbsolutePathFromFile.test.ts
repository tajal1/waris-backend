import { getAbsolutePathFromFile } from '../getAbsolutePathFromFile'

describe('getAbsolutePath', () => {
    it('should return absolute path for uploaded file', () => {
        const file = {
            path: 'src/index.js',
            destination: 'src/uploads',
            filename: 'test.jpg'
        }
        const result = getAbsolutePathFromFile(file)
        expect(result).toEqual(`${process.env.PWD}/${file.destination}${file.filename}`)
    })

    it('should not return absolute path for uploaded file', () => {
        const file = {
            path: 'src/index.js',
            destination: 'src/uploads',
            filename: 'file.pdf'
        }
        const result = getAbsolutePathFromFile(file)
        expect(result).not.toEqual(`${file?.destination}${file.filename}`)
    })
})
