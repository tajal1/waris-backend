export const getUniqueArray = (arr: Array<any>) => {
    const uniqueArray = arr.filter((item, index) => {
        return (
            index ===
            arr.findIndex(ele => {
                return JSON.stringify(ele) === JSON.stringify(item)
            })
        )
    })
    return uniqueArray
}
