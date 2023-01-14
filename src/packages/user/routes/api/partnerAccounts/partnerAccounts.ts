import { partnerAccounts } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccount/PartnerAccountsController');

partnerAccountsRouter.get(partnerAccounts.GET_PARTNERACCOUNT, controller.getPartnerAccount);
partnerAccountsRouter.put(partnerAccounts.PUT_PARTNERACCOUNT, controller.updatePartnerAccount);
partnerAccountsRouter.post(partnerAccounts.POST_PARTNERACCOUNT, controller.createPartnerAccount);
partnerAccountsRouter.patch(partnerAccounts.PATCH_PARTNERACCOUNT, controller.patchPartnerAccount);
partnerAccountsRouter.delete(partnerAccounts.DELETE_PARTNERACCOUNT, controller.deletePartnerAccount);
partnerAccountsRouter.get(partnerAccounts.GET_PARTNERACCOUNTS, controller.getPartnerAccounts);

export default partnerAccountsRouter;
