export function deepFreeze<T>(obj: T): Readonly<T> {
    Object.freeze(obj) // Freeze the top-level object.

    // Loop through each property of the object.
    Object.getOwnPropertyNames(obj).forEach(function (prop) {
        const propValue = obj[prop as keyof T]

        // If the property is an object, recursively freeze it.
        if (typeof propValue === 'object' && propValue !== null) {
            deepFreeze(propValue)
        }
    })

    return obj as Readonly<T>
}
