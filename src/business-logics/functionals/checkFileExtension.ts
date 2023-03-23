export function checkFileExtension(file: any, ext: string[], key: 'path' | 'mimetype' = 'mimetype'): boolean {
    const fileExt = key === 'mimetype' ? file[key].split('/').pop() : file[key].split('.').pop()
    if (!ext.includes(fileExt)) return false
    return true
}
