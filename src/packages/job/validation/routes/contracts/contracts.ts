import { contracts } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const contractsValidationRouter: IRouter = NodeServer.server().router();

import { postContractValidator } from '../../schemas/contract/postContract';
import { putContractValidator } from '../../schemas/contract/putContract';
import { patchContractValidator } from '../../schemas/contract/patchContract';

contractsValidationRouter.post(contracts.POST_CONTRACT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postContractValidator)
);
contractsValidationRouter.put(contracts.PUT_CONTRACT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putContractValidator)
);
contractsValidationRouter.patch(contracts.PATCH_CONTRACT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchContractValidator)
);

export default contractsValidationRouter;
