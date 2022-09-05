import { agencyClientMemos } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyClientMemosRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyClientMemo/AgencyClientMemosController');
agencyClientMemosRouter.post(agencyClientMemos.POST_AGENCYCLIENTMEMO, controller.createAgencyClientMemo);
agencyClientMemosRouter.put(agencyClientMemos.PUT_AGENCYCLIENTMEMO, controller.updateAgencyClientMemo);
agencyClientMemosRouter.patch(agencyClientMemos.PATCH_AGENCYCLIENTMEMO, controller.patchAgencyClientMemo);
agencyClientMemosRouter.get(agencyClientMemos.GET_AGENCYCLIENTMEMOS, controller.getAgencyClientMemos);
agencyClientMemosRouter.get(agencyClientMemos.GET_AGENCYCLIENTMEMO, controller.getAgencyClientMemo);
agencyClientMemosRouter.delete(agencyClientMemos.DELETE_AGENCYCLIENTMEMO, controller.deleteAgencyClientMemo);

export default agencyClientMemosRouter;
