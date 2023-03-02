import { Logic, Method, Registerer } from 'lib-logic-injection-interface';
import TokenService from '../../private-modules/tokens/tokens';
import { throwError } from '../../private-modules/error/customErrorThrow.service';
import { responseConstant } from '../../packages/user/constants/response.constant';

const logic: Logic<any> = async (query: any, Model: any) => {
    const tokenService = new TokenService();
    try {
        if (await tokenService.verifyToken(query.where.token)) {
            const decodeTokenData: any = await tokenService.decodeToken(query.where.token);
            let temporaryPartner = await Model.getModel({ where: { email: decodeTokenData.email } });
            if (temporaryPartner) {
                temporaryPartner = await Model.updateModel(temporaryPartner, { isEmailVerified: true });
                return temporaryPartner;
            } else {
                throwError('temporaryPartner not found.', '404');
            }
        } else {
            throwError(
                responseConstant.AUTH.TOKEN.INVALID_TOKEN.MESSAGE,
                responseConstant.AUTH.TOKEN.INVALID_TOKEN.CODE
            );
        }
    } catch (error) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('TemporaryPartner', Method.get, logic);
