import { contracts } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const contractsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/contract//ContractsController');
contractsRouter.post(contracts.POST_CONTRACT, controller.createContract);
contractsRouter.put(contracts.PUT_CONTRACT, controller.updateContract);
contractsRouter.patch(contracts.PATCH_CONTRACT, controller.patchContract);
contractsRouter.get(contracts.GET_CONTRACTS, controller.getContracts);
contractsRouter.get(contracts.GET_CONTRACT, controller.getContract);
contractsRouter.delete(contracts.DELETE_CONTRACT, controller.deleteContract);

export default contractsRouter;
