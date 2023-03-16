export function getAbsolutePath(path: string) {
    return require?.main?.path + '/' + path.split(/\/(.*)/s)[1]
}
