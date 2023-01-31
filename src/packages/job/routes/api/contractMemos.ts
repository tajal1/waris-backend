import { contractMemos } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const contractMemosRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/ContractMemosController');

contractMemosRouter.get(contractMemos.GET_CONTRACTMEMO, controller.getContractMemo);
contractMemosRouter.put(contractMemos.PUT_CONTRACTMEMO, controller.updateContractMemo);
contractMemosRouter.post(contractMemos.POST_CONTRACTMEMO, controller.createContractMemo);
contractMemosRouter.patch(contractMemos.PATCH_CONTRACTMEMO, controller.patchContractMemo);
contractMemosRouter.delete(contractMemos.DELETE_CONTRACTMEMO, controller.deleteContractMemo);
contractMemosRouter.get(contractMemos.GET_CONTRACTMEMOS, controller.getContractMemos);

export default contractMemosRouter;
