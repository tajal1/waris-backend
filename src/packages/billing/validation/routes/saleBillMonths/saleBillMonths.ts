import { saleBillMonths } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const saleBillMonthsValidationRouter: IRouter = NodeServer.server().router();

import { postSaleBillMonthValidator } from '../../schemas/saleBillMonth/postSaleBillMonth';
import { putSaleBillMonthValidator } from '../../schemas/saleBillMonth/putSaleBillMonth';
import { patchSaleBillMonthValidator } from '../../schemas/saleBillMonth/patchSaleBillMonth';

saleBillMonthsValidationRouter.post(saleBillMonths.POST_SALEBILLMONTH, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postSaleBillMonthValidator)
);
saleBillMonthsValidationRouter.put(saleBillMonths.PUT_SALEBILLMONTH, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putSaleBillMonthValidator)
);
saleBillMonthsValidationRouter.patch(saleBillMonths.PATCH_SALEBILLMONTH, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchSaleBillMonthValidator)
);

export default saleBillMonthsValidationRouter;
