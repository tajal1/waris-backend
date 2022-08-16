import { partnerAccounts } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountsRouter: IRouter = NodeServer.server().getRouter();
const controller = require('../../../controller/partnerAccount/PartnerAccountsController');
import { validate } from '../../../validation/validationMiddleware';

partnerAccountsRouter.post(partnerAccounts.POST_PARTNERACCOUNT, validate(), controller.createPartnerAccount);
partnerAccountsRouter.put(partnerAccounts.PUT_PARTNERACCOUNT, validate(), controller.updatePartnerAccount);
partnerAccountsRouter.patch(partnerAccounts.PATCH_PARTNERACCOUNT, validate(), controller.patchPartnerAccount);
partnerAccountsRouter.get(partnerAccounts.GET_PARTNERACCOUNTS, controller.getPartnerAccounts);
partnerAccountsRouter.get(partnerAccounts.GET_PARTNERACCOUNT, controller.getPartnerAccount);
partnerAccountsRouter.delete(partnerAccounts.DELETE_PARTNERACCOUNT, controller.deletePartnerAccount);

export default partnerAccountsRouter;
