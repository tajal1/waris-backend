import { Logic, Registerer, Method } from 'lib-logic-injection-interface';

export const createAgencyClientContacts: Logic<any> = async (req: any, Model: any) => {
    const token = req?.headers?.token;

    try {
        const authorAgentAccountAgencyId = token?.userId || undefined;
        if (authorAgentAccountAgencyId === undefined) {
            throw new Error("Coudn't identify the user");
        }

        return Model.createModel({
            ...req?.body,
            authorAgentAccountAgencyId
        });
    } catch (error: any) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('AgencyClientContact', Method.post, createAgencyClientContacts);
