export const isJSON = (str: string | undefined) => {
    try {
        return JSON.parse(<string>str) && !!str
    } catch (e) {
        return false
    }
}
