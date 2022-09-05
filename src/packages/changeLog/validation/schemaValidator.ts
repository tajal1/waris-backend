import { ValidationError } from 'yup';

interface SchemaValidationInterface {
    [key: string]: {
        yupSchema: any;
        validateOptions?: any;
    };
}

export interface ErrorMessages {
    [key: string]: {
        key: string;
        message: string;
    };
}

export interface ExpressYupMiddlewareInterface {
    schema: SchemaValidationInterface;
    errorMessages?: ErrorMessages;
}

export const validatePayload = async ({
    schemaValidator,
    payload,
    propertiesToValidate
}: {
    schemaValidator: ExpressYupMiddlewareInterface;
    payload: any;
    propertiesToValidate: string[];
}) => {
    const errors: any = {};
    for (const propertyToValidate of propertiesToValidate) {
        const propertySchema = schemaValidator.schema[propertyToValidate];
        try {
            await propertySchema?.yupSchema.validateSync(payload[propertyToValidate], {
                ...propertySchema.validateOptions,
                abortEarly: false,
                context: {
                    payload,
                    ...propertySchema.validateOptions?.context
                }
            });
        } catch (yupValidationError: any) {
            errors[propertyToValidate] = buildErrorPayload({
                yupValidationError,
                errorMessages: schemaValidator.errorMessages
            });
        }
    }

    return Object.keys(errors).length ? errors : null;
};

const buildErrorPayload = ({
    errorMessages,
    yupValidationError
}: {
    errorMessages: any;
    yupValidationError: ValidationError;
}) => {
    const yupValidationResultErrors =
        yupValidationError.inner && yupValidationError.inner.length > 0
            ? yupValidationError.inner
            : [yupValidationError];

    return yupValidationResultErrors.reduce(
        (errorsResult, { path: propertyPath, message: yupErrorMessage }: ValidationError) => {
            if (errorsResult.find(({ propertyPath: accPropertyPath }) => accPropertyPath === propertyPath)) {
                return errorsResult;
            }

            // msg => because our error wrapped messages are tagged with msg key
            const errorMessage = errorMessages ? errorMessages[yupErrorMessage] : yupErrorMessage;

            return errorsResult.concat({
                ...errorMessage
            });
        },
        []
    );
};
