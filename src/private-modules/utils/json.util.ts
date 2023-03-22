export const isJsonString = (str: string | undefined) => {
    try {
        return JSON.parse(<string>str) && !!str
    } catch (e) {
        return false
    }
}
