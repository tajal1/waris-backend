import { Logic, Registerer, Method } from 'lib-logic-injection-interface';
import { checkIfReqHeaderHasTokenPayload } from '../functionals/checkIfReqHeaderHasTokenPayload';
import { getUserIdFromTokenPayload } from '../functionals/getUserIdFromTokenPayload';

export const createAgencyClientContacts: Logic<any> = async (req: any, Model: any) => {
    if (checkIfReqHeaderHasTokenPayload(req)) {
        const token = req.headers.token;
        const authorId = getUserIdFromTokenPayload(token);

        if (authorId) {
            try {
                return Model.createModel({
                    ...req?.body,
                    authorAgentAccountAgencyId: authorId,
                    lastAuthorAgentAccountAgencyId: authorId
                });
            } catch (error) {
                return Promise.reject(error);
            }
        }
    }
};

Registerer.instance.register('AgencyClientContact', Method.post, createAgencyClientContacts);
