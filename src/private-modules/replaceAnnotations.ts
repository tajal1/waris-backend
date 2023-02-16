/**
 * @param fromAnnotatedText 'Hi @{name}, I am really @{state}, take them all away.'
 * @param withAnnotations [
 *     {placeholder: @{name}, variable: name},
 *     {placeholder: @{state}, variable: mentalState}
 * ]
 * @param withData {name: "Hasan", mentalState: "Frustrated"}
 * @returns annotations replaced text
 */
export const replaceAnnotations = (fromAnnotatedText: string, withAnnotations: any, withData: any) => {
    let annotationReplacedText = fromAnnotatedText;
    for (const annotation of withAnnotations) {
        annotationReplacedText = fromAnnotatedText?.replace(
            new RegExp(`${annotation.placeholder}`, 'g'),
            withData[annotation.variable]
        );
    }

    return annotationReplacedText;
};
