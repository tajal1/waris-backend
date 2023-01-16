export const getUserIdFromTokenPayload = (payload: any) => {
    const userId = payload?.userId || undefined;

    return userId;
};
