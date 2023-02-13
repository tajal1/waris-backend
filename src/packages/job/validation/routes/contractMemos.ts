import { contractMemos } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const contractMemosValidationRouter: IRouter = NodeServer.server().router();

import { postContractMemoValidator } from '../schemas/postContractMemo';
import { putContractMemoValidator } from '../schemas/putContractMemo';
import { patchContractMemoValidator } from '../schemas/patchContractMemo';

contractMemosValidationRouter.post(contractMemos.POST_CONTRACTMEMO, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postContractMemoValidator)
);
contractMemosValidationRouter.put(contractMemos.PUT_CONTRACTMEMO, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putContractMemoValidator)
);
contractMemosValidationRouter.patch(contractMemos.PATCH_CONTRACTMEMO, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchContractMemoValidator)
);

export default contractMemosValidationRouter;
