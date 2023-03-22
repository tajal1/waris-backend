export function getAbsolutePathFromFile(file: { [key: string]: any }) {
    return process.env.PWD + '/' + file?.destination + file?.filename
}
