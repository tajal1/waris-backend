import { agencyClientMemos } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyClientMemosRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyClientMemo/AgencyClientMemosController');

agencyClientMemosRouter.get(agencyClientMemos.GET_AGENCYCLIENTMEMO, controller.getAgencyClientMemo);
agencyClientMemosRouter.put(agencyClientMemos.PUT_AGENCYCLIENTMEMO, controller.updateAgencyClientMemo);
agencyClientMemosRouter.post(agencyClientMemos.POST_AGENCYCLIENTMEMO, controller.createAgencyClientMemo);
agencyClientMemosRouter.patch(agencyClientMemos.PATCH_AGENCYCLIENTMEMO, controller.patchAgencyClientMemo);
agencyClientMemosRouter.delete(agencyClientMemos.DELETE_AGENCYCLIENTMEMO, controller.deleteAgencyClientMemo);
agencyClientMemosRouter.get(agencyClientMemos.GET_AGENCYCLIENTMEMOS, controller.getAgencyClientMemos);

export default agencyClientMemosRouter;
