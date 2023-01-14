import { saleBills } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const saleBillsValidationRouter: IRouter = NodeServer.server().router();

import { postSaleBillValidator } from '../../schemas/saleBill/postSaleBill';
import { putSaleBillValidator } from '../../schemas/saleBill/putSaleBill';
import { patchSaleBillValidator } from '../../schemas/saleBill/patchSaleBill';

saleBillsValidationRouter.post(saleBills.POST_SALEBILL, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postSaleBillValidator)
);
saleBillsValidationRouter.put(saleBills.PUT_SALEBILL, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putSaleBillValidator)
);
saleBillsValidationRouter.patch(saleBills.PATCH_SALEBILL, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchSaleBillValidator)
);

export default saleBillsValidationRouter;
