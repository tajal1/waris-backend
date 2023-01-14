import { contracts } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const contractsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/contract/ContractsController');

contractsRouter.get(contracts.GET_CONTRACT, controller.getContract);
contractsRouter.put(contracts.PUT_CONTRACT, controller.updateContract);
contractsRouter.post(contracts.POST_CONTRACT, controller.createContract);
contractsRouter.patch(contracts.PATCH_CONTRACT, controller.patchContract);
contractsRouter.delete(contracts.DELETE_CONTRACT, controller.deleteContract);
contractsRouter.get(contracts.GET_CONTRACTS, controller.getContracts);

export default contractsRouter;
