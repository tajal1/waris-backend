export function checkFileExtension(file: any, ext: string[], key = 'mimetype'): boolean {
    const array = file[key].split('/')
    const fileExt = array[array.length - 1]
    if (!ext.includes(fileExt)) return false
    return true
}
