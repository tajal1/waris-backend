/**
 * @param fromAnnotatedText 'Hi @{name}, I am really @{mentalState}, take them all away.'
 * @param withAnnotations [
 *     {placeholder: @{name}, variable: name},
 *     {placeholder: @{mentalState}, variable: mentalState}
 * ]
 * @param withData {name: "Hasan", mentalState: "Happy"}
 * @returns annotations replaced text
 */
export const replaceAnnotations = (fromAnnotatedText: string, withAnnotations: any, withData: any) => {
    let annotationReplacedText = fromAnnotatedText
    for (const annotation of withAnnotations) {
        annotationReplacedText = annotationReplacedText?.replace(
            new RegExp(`${annotation.placeholder}`, 'g'),
            withData[annotation.variable]
        )
    }
    return annotationReplacedText
}

export const emailValidation = (email: string) => {
    const validRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
    return !!email.match(validRegex)
}
