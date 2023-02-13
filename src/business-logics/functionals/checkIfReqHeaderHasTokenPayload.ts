export const checkIfReqHeaderHasTokenPayload = (req: any) => {
    const token = req?.headers?.token;

    return token ? token : undefined;
};
