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
        annotationReplacedText = fromAnnotatedText?.replace(
            new RegExp(`${annotation.placeholder}`, 'g'),
            withData[annotation.variable]
        )
        fromAnnotatedText = annotationReplacedText
    }
    return annotationReplacedText
}
